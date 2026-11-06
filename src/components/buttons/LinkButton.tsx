import { forwardRef } from "react";

import Button, { type ButtonProps } from "@mui/material/Button";

export interface LinkButtonProps extends Omit<ButtonProps, "variant"> {
  label?: string;
  href?: string;
  variant?: ButtonProps["variant"];
}

/** Outlined button intended for secondary or link-like actions. */
const LinkButton = forwardRef<HTMLButtonElement, LinkButtonProps>(
  (
    {
      label,
      href,
      variant = "outlined",
      color = "primary",
      size = "large",
      fullWidth = false,
      onClick,
      children,
      ...props
    },
    ref,
  ) => (
    <Button
      ref={ref}
      variant={variant}
      color={color}
      size={size}
      fullWidth={fullWidth}
      onClick={onClick}
      {...(href && { href })}
      {...props}
    >
      {children ?? label}
    </Button>
  ),
);

LinkButton.displayName = "LinkButton";

export default LinkButton;
