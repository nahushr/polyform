import type { ReactNode } from "react";
import { AppButton as Button, type ButtonProps } from "../admin-ui/mui";
import styles from "./grid-actions.module.css";

export type GridActionAppearance =
  | "primary"
  | "secondary"
  | "utility"
  | "onDark";

export interface GridActionButtonProps extends Omit<ButtonProps, "color"> {
  appearance?: GridActionAppearance;
  startIcon?: ReactNode;
}

/** A ready-styled grid action button. Pass className or sx to override it. */
export function GridActionButton({
  appearance = "secondary",
  className,
  startIcon,
  children,
  ...buttonProps
}: Readonly<GridActionButtonProps>) {
  const appearanceClasses: Record<GridActionAppearance, string> = {
    primary: styles.primaryAction,
    secondary: styles.secondaryAction,
    utility: styles.utilityAction,
    onDark: styles.onDarkAction,
  };
  return (
    <Button
      {...buttonProps}
      color="inherit"
      startIcon={startIcon}
      className={`${styles.actionButton} ${appearanceClasses[appearance]} ${className ?? ""}`.trim()}
    >
      {children}
    </Button>
  );
}

export default GridActionButton;
