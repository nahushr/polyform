import { forwardRef, type ReactNode } from "react";
import Typography, { type TypographyProps } from "@mui/material/Typography";

import RequiredAsterisk from "./RequiredAsterisk";
import styles from "./FieldLabel.module.scss";

export interface FieldLabelProps extends Omit<TypographyProps, "variant" | "sx"> {
  text?: string;
  children?: ReactNode;
  required?: boolean;
}

/** Shared uppercase label style for form fields and read-only details. */
const FieldLabel = forwardRef<HTMLElement, FieldLabelProps>(
  ({ text, children, color = "text.secondary", className, required = false, ...props }, ref) => (
    <Typography
      ref={ref}
      variant="subtitle2"
      color={color}
      className={[styles.fieldLabel, className].filter(Boolean).join(" ")}
      {...props}
    >
      {text ?? children}
      {required && <RequiredAsterisk />}
    </Typography>
  ),
);

FieldLabel.displayName = "FieldLabel";

export default FieldLabel;
