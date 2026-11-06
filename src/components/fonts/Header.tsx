import { forwardRef } from "react";
import Typography, { type TypographyProps } from "@mui/material/Typography";

export interface HeaderProps extends Omit<TypographyProps, "variant" | "children"> {
  label: string;
  variant?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

/** Shared heading component used by app pages and dialogs. */
const Header = forwardRef<HTMLElement, HeaderProps>(
  ({ label, variant = "h4", color = "textPrimary", ...props }, ref) => (
    <Typography ref={ref} variant={variant} color={color} {...props}>
      {label}
    </Typography>
  ),
);

Header.displayName = "Header";

export default Header;
