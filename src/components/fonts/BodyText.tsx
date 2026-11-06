import { forwardRef, type ReactNode } from "react";
import Typography, { type TypographyProps } from "@mui/material/Typography";
import DOMPurify from "dompurify";

export interface BodyTextProps extends Omit<
  TypographyProps,
  "variant" | "dangerouslySetInnerHTML"
> {
  text?: string;
  children?: ReactNode;
  variant?: "body1" | "body2";
  enableHtml?: boolean;
}

/** Shared body copy with the app's established body1 default. */
const BodyText = forwardRef<HTMLElement, BodyTextProps>(
  (
    {
      text,
      children,
      variant = "body1",
      color = "textPrimary",
      enableHtml = false,
      ...props
    },
    ref,
  ) => {
    const content = text ?? children;
    if (enableHtml && typeof content === "string") {
      return (
        <Typography
          ref={ref}
          variant={variant}
          color={color}
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(content) }}
          {...props}
        />
      );
    }

    return (
      <Typography ref={ref} variant={variant} color={color} {...props}>
        {content}
      </Typography>
    );
  },
);

BodyText.displayName = "BodyText";

export default BodyText;
