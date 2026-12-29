import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import styles from "./PolyFormButton.module.scss";

export type PolyFormButtonVariant =
  | "primary"
  | "secondary"
  | "outlined"
  | "ghost"
  | "teal"
  | "pill"
  | "danger";

export type PolyFormButtonSize = "small" | "medium" | "large";

export interface PolyFormButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color"> {
  variant?: PolyFormButtonVariant;
  size?: PolyFormButtonSize;
  active?: boolean;
  fullWidth?: boolean;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  ariaLabel?: string;
  children?: ReactNode;
}

/**
 * Standard PolyForm Button component supporting multiple design system variants and sizes.
 */
export const PolyFormButton = forwardRef<HTMLButtonElement, PolyFormButtonProps>(
  (
    {
      variant = "primary",
      size = "medium",
      active = false,
      fullWidth = false,
      startIcon,
      endIcon,
      ariaLabel,
      className,
      disabled,
      type = "button",
      children,
      ...props
    },
    ref,
  ) => {
    const classNames = [
      styles["polyform-button"],
      styles[`polyform-button--${variant}`],
      styles[`polyform-button--${size}`],
      fullWidth ? styles["polyform-button--full-width"] : "",
      active ? styles["is-active"] : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        aria-label={ariaLabel}
        className={classNames}
        {...props}
      >
        {startIcon && <span className="polyform-button__icon-start" aria-hidden="true">{startIcon}</span>}
        {children}
        {endIcon && <span className="polyform-button__icon-end" aria-hidden="true">{endIcon}</span>}
      </button>
    );
  },
);

PolyFormButton.displayName = "PolyFormButton";

export default PolyFormButton;
