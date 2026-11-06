import { forwardRef } from "react";

import Button, { type ButtonProps } from "@mui/material/Button";
import Link from "@mui/material/Link";

import styles from "./BlueButton.module.scss";

export interface BlueButtonProps extends Omit<
  ButtonProps,
  "color" | "variant"
> {
  label?: string;
  href?: string;
  color?: ButtonProps["color"];
  variant?: ButtonProps["variant"];
}

/**
 * Primary button with optional link support.
 * Defaults to the contained primary MUI button style.
 */
const BlueButton = forwardRef<HTMLButtonElement, BlueButtonProps>(
  (
    {
      label,
      href,
      color = "primary",
      variant = "contained",
      size = "large",
      fullWidth = false,
      onClick,
      children,
      ...props
    },
    ref,
  ) => {
    const button = (
      <Button
        ref={ref}
        color={color}
        variant={variant}
        size={size}
        fullWidth={fullWidth}
        onClick={onClick}
        {...(href && { href })}
        {...props}
      >
        {children ?? label}
      </Button>
    );

    if (href && !props.component) {
      return (
        <Link
          href={href}
          underline="none"
          className={
            styles[
              fullWidth ? "blue-button__link--full-width" : "blue-button__link"
            ]
          }
        >
          {button}
        </Link>
      );
    }

    return button;
  },
);

BlueButton.displayName = "BlueButton";

export default BlueButton;
