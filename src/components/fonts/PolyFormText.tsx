import { forwardRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import Typography, { type TypographyProps } from "@mui/material/Typography";
import { sanitizeHtml } from "../../utils/sanitizeHtml";

import fontFamilyData from "../../data/font-families.json";
import fieldLabelStyles from "./FieldLabel.module.scss";
import styles from "./RequiredAsterisk.module.scss";

export type PolyFormFontFamily = keyof typeof fontFamilyData;
export const POLYFORM_FONT_FAMILIES = Object.fromEntries(
  Object.entries(fontFamilyData).map(([name, definition]) => [name, definition.stack]),
) as Record<PolyFormFontFamily, string>;
export type PolyFormTextVariant =
  | "header"
  | "subheader"
  | "body"
  | "fieldLabel"
  | "primary"
  | "secondary"
  | "requiredAsterisk";

export interface PolyFormTextProps extends Omit<
  TypographyProps,
  "variant" | "children" | "component" | "dangerouslySetInnerHTML"
> {
  /** Semantic PolyForm presets plus MUI's standard variant names for migration compatibility. */
  variant?: PolyFormTextVariant | TypographyProps["variant"];
  typographyVariant?: TypographyProps["variant"];
  component?: ElementType;
  text?: string;
  children?: ReactNode;
  required?: boolean;
  enableHtml?: boolean;
  /** A preset name from POLYFORM_FONT_FAMILIES or any CSS font-family stack. */
  fontFamily?: string;
}

type TypographyPreset = {
  typographyVariant: TypographyProps["variant"];
  component: ElementType;
  color: TypographyProps["color"];
  fontWeight?: NonNullable<TypographyProps["fontWeight"]>;
};

const TYPOGRAPHY_PRESETS: Record<Exclude<PolyFormTextVariant, "requiredAsterisk">, TypographyPreset> = {
  header: { typographyVariant: "h4", component: "h2", color: "textPrimary" },
  subheader: { typographyVariant: "h6", component: "h3", color: "textSecondary" },
  body: { typographyVariant: "body1", component: "p", color: "textPrimary" },
  fieldLabel: { typographyVariant: "subtitle2", component: "label", color: "#405b4d" },
  primary: { typographyVariant: "subtitle1", component: "span", color: "textPrimary", fontWeight: 500 },
  secondary: { typographyVariant: "body2", component: "span", color: "textSecondary" },
};

const isPresetVariant = (
  value: PolyFormTextProps["variant"],
): value is Exclude<PolyFormTextVariant, "requiredAsterisk"> =>
  value != null && Object.prototype.hasOwnProperty.call(TYPOGRAPHY_PRESETS, value);

const resolveFontFamily = (fontFamily?: string): string | undefined => {
  if (!fontFamily) return undefined;
  return POLYFORM_FONT_FAMILIES[fontFamily as PolyFormFontFamily] ?? fontFamily;
};

/** One typography primitive for headings, copy, labels, helper text, and required markers. */
const PolyFormText = forwardRef<HTMLElement, PolyFormTextProps>(
  (
    {
      variant = "body",
      typographyVariant,
      component,
      text,
      children,
      required = false,
      enableHtml = false,
      fontFamily,
      color,
      fontWeight,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const content = text ?? children;
    const isRequiredAsterisk = variant === "requiredAsterisk";
    const preset = isPresetVariant(variant) ? TYPOGRAPHY_PRESETS[variant] : undefined;
    const resolvedTypographyVariant = typographyVariant ?? preset?.typographyVariant ?? variant as TypographyProps["variant"];
    const resolvedFontFamily = resolveFontFamily(fontFamily);
    const resolvedStyle = resolvedFontFamily
      ? ({
          ...style,
          "--polyform-text-font-family": resolvedFontFamily,
        } as CSSProperties)
      : style;

    if (isRequiredAsterisk) {
      return (
        <span
          aria-hidden="true"
          className={[styles.requiredAsterisk, className].filter(Boolean).join(" ")}
          style={resolvedStyle}
        >
          {content ?? "*"}
        </span>
      );
    }

    const isHtml = enableHtml && typeof content === "string";
    const htmlContent = isHtml ? sanitizeHtml(content) : undefined;
    const resolvedHtml =
      isHtml && variant === "fieldLabel" && required
        ? `${htmlContent}<span class="${styles.requiredAsterisk}">*</span>`
        : htmlContent;

    return (
      <Typography
        ref={ref}
        variant={resolvedTypographyVariant}
        component={component ?? preset?.component ?? "span"}
        color={color ?? preset?.color}
        fontWeight={fontWeight ?? preset?.fontWeight}
        className={
          [
            variant === "fieldLabel" ? fieldLabelStyles.fieldLabel : undefined,
            resolvedFontFamily ? fieldLabelStyles.fontFamilyOverride : undefined,
            className,
          ]
            .filter(Boolean)
            .join(" ") || undefined
        }
        style={resolvedStyle}
        dangerouslySetInnerHTML={isHtml ? { __html: resolvedHtml ?? "" } : undefined}
        {...props}
      >
        {!isHtml && content}
        {!isHtml && variant === "fieldLabel" && required && (
          <span aria-hidden="true" className={styles.requiredAsterisk}>
            *
          </span>
        )}
      </Typography>
    );
  },
);

PolyFormText.displayName = "PolyFormText";

export default PolyFormText;
