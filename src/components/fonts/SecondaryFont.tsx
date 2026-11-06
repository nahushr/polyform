import { forwardRef, type ReactNode } from "react";
import Typography, { type TypographyProps } from "@mui/material/Typography";

export interface SecondaryFontProps extends Omit<TypographyProps, "variant"> {
  text?: string;
  children?: ReactNode;
  variant?: "body2" | "caption" | "overline";
}

/** Shared secondary copy for supporting information and metadata. */
const SecondaryFont = forwardRef<HTMLElement, SecondaryFontProps>(
  (
    { text, children, variant = "body2", color = "textSecondary", ...props },
    ref,
  ) => (
    <Typography ref={ref} variant={variant} color={color} {...props}>
      {text ?? children}
    </Typography>
  ),
);

SecondaryFont.displayName = "SecondaryFont";

export default SecondaryFont;
