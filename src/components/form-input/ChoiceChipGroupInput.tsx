import type { CSSProperties } from "react";

import { AppBox, AppFormHelperText } from "../material-ui-component-wrappers";
import ColorSwatch from "./ColorSwatch";

import styles from "../../styles/FormInput.module.scss";

export interface ChoiceChipOption {
  value: string | number;
  label: string;
  backgroundColor?: string;
  textColor?: string;
  swatchColor?: string;
}

export interface ChoiceChipGroupInputProps {
  className?: string;
  options: ChoiceChipOption[];
  value: string | number | null | undefined;
  onChange: (value: string | number) => void;
  ariaLabel: string;
  /** Optional accent color applied to selected chips, swatch dots, and border. */
  color?: string;
  /** Whether to render the leading color swatch dot inside each chip (defaults to true). */
  showSwatch?: boolean;
  disabled?: boolean;
  error?: string;
  dataTestIdPrefix?: string;
}

/** Single-choice, color-aware chip group for compact categorical inputs. */
const ChoiceChipGroupInput = ({
  options,
  value,
  onChange,
  ariaLabel,
  color,
  showSwatch = true,
  disabled = false,
  error,
  dataTestIdPrefix,
  className,
}: ChoiceChipGroupInputProps): JSX.Element => (
  <AppBox className={className}>
    <AppBox
      className={styles["choice-chip-group"]}
      role="radiogroup"
      aria-label={ariaLabel}
      aria-invalid={Boolean(error)}
    >
      {options.map((option) => {
        const selected = value === option.value;
        const colorStyle = {
          "--choice-chip-background":
            option.backgroundColor ??
            ((() => {
    if (color) {
        if (selected) {
            return color;
        }
        else {
            return `${color}14`;
        }
    }
    else {
        return "var(--app-input, #f1f3f6)";
    }
})()),
          "--choice-chip-foreground":
            option.textColor ??
            ((() => {
    if (color) {
        if (selected) {
            return "#ffffff";
        }
        else {
            return color;
        }
    }
    else {
        return "var(--app-text, #334155)";
    }
})()),
          "--choice-chip-swatch":
            option.swatchColor ??
            (selected && color ? "#ffffff" : color ?? option.textColor ?? "var(--app-text-muted, #64748b)"),
          ...((() => {
    if (selected && color) {
        return { backgroundColor: option.backgroundColor ?? color, color: option.textColor ?? "#ffffff", borderColor: option.swatchColor ?? color };
    }
    else {
        if (color) {
            return { backgroundColor: option.backgroundColor ?? `${color}14`, color: option.textColor ?? color, borderColor: option.swatchColor ? `${option.swatchColor}55` : `${color}45` };
        }
        else {
            return {};
        }
    }
})()),
        } as unknown as CSSProperties;

        return (
          <AppBox
            key={option.value}
            component="button"
            type="button"
            role="radio"
            aria-checked={selected}
            disabled={disabled}
            data-test-id={dataTestIdPrefix ? `${dataTestIdPrefix}-${option.value}` : undefined}
            onClick={() => onChange(option.value)}
            className={`${styles["choice-chip-group__option"]} ${selected ? styles["choice-chip-group__option--selected"] : ""}`}
            style={colorStyle}
          >
            {showSwatch && (
              <ColorSwatch color={option.swatchColor ?? (selected && color ? "#ffffff" : color ?? option.textColor ?? "#64748b")} />
            )}
            <span>{option.label}</span>
            {selected && <span className={styles["choice-chip-group__selected"]}>Selected</span>}
          </AppBox>
        );
      })}
    </AppBox>
    {error && <AppFormHelperText error>{error}</AppFormHelperText>}
  </AppBox>
);

export default ChoiceChipGroupInput;
