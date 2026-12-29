import type { ReactNode } from "react";
import Button, { type ButtonProps } from "@mui/material/Button";

export interface GrayButtonProps extends ButtonProps {
  label?: ReactNode;
}

/** Outlined neutral action used for secondary and cancel actions. */
const GrayButton = ({
  label,
  children,
  ...props
}: Readonly<GrayButtonProps>): JSX.Element => (
  <Button variant="outlined" color="inherit" {...props}>
    {label ?? children}
  </Button>
);

export default GrayButton;
