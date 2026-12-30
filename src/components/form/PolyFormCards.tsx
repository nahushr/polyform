import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import Box from "@mui/material/Box";
import Button, { type ButtonProps } from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import FormControlLabel from "@mui/material/FormControlLabel";
import Paper from "@mui/material/Paper";
import PolyFormText from "../fonts/PolyFormText";
import { useState, type ReactNode } from "react";

import styles from "./PolyFormCards.module.scss";
import { AppCheckbox } from "../material-ui-component-wrappers";

const joinClasses = (...classNames: Array<string | undefined>): string =>
  classNames.filter(Boolean).join(" ");

export interface PolyFormCardGridProps {
  children: ReactNode;
  columns?: 1 | 2 | 3 | 4;
  layout?: "grid" | "masonry";
  className?: string;
  label?: string;
}

export const PolyFormCardGrid = ({
  children,
  columns = 3,
  layout = "grid",
  className,
  label,
}: Readonly<PolyFormCardGridProps>): JSX.Element => (
  <Box
    className={joinClasses(
      styles.grid,
      styles[`grid${columns}`],
      layout === "masonry" ? styles.masonry : undefined,
      className,
    )}
    aria-label={label}
  >
    {children}
  </Box>
);

export const OpsCardGrid = PolyFormCardGrid;

export interface PolyFormContentCardProps {
  title: ReactNode;
  subtitle?: ReactNode;
  badge?: ReactNode;
  headerAction?: ReactNode;
  children: ReactNode;
  variant?: "default" | "view";
  className?: string;
  headerClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  bodyClassName?: string;
  testId?: string;
}

export const PolyFormContentCard = ({
  title,
  subtitle,
  badge,
  headerAction,
  children,
  variant = "default",
  className,
  headerClassName,
  titleClassName,
  subtitleClassName,
  bodyClassName,
  testId,
}: Readonly<PolyFormContentCardProps>): JSX.Element => (
  <Paper
    component="section"
    elevation={0}
    className={joinClasses(
      styles.card,
      variant === "view" ? styles.cardView : undefined,
      className,
    )}
    aria-label={typeof title === "string" ? title : undefined}
    data-test-id={testId}
  >
    <header className={joinClasses(styles.cardHeader, headerClassName)}>
      <div className={styles.cardHeading}>
        <PolyFormText component="h3" className={joinClasses(styles.cardTitle, titleClassName)}>
          {title}
        </PolyFormText>
        {subtitle != null && subtitle !== false && (
          <PolyFormText component="p" className={joinClasses(styles.cardSubtitle, subtitleClassName)}>
            {subtitle}
          </PolyFormText>
        )}
      </div>
      {(badge != null || headerAction != null) && (
        <div className={styles.cardHeaderAction}>
          {badge != null && (
            <PolyFormText component="span" className={styles.badge}>
              {badge}
            </PolyFormText>
          )}
          {headerAction}
        </div>
      )}
    </header>
    <div className={joinClasses(styles.cardBody, bodyClassName)}>{children}</div>
  </Paper>
);

export const OpsFormCard = PolyFormContentCard;

export interface PolyFormCheckboxOptionProps {
  className?: string;
  checked: boolean;
  disabled?: boolean;
  label: string;
  description?: string;
  onChange: (checked: boolean) => void;
  testId?: string;
}

/** Shared choice row for grouped permission and capability cards. */
export const PolyFormCheckboxOption = ({
  className,
  checked,
  disabled = false,
  label,
  description,
  onChange,
  testId,
}: Readonly<PolyFormCheckboxOptionProps>): JSX.Element => (
  <FormControlLabel
    className={joinClasses(styles.option, className)}
    data-test-id={testId}
    control={
      <AppCheckbox
        checked={checked}
        disabled={disabled}
        size="small"
        onChange={(_, nextChecked) => onChange(nextChecked)}
        inputProps={{ "aria-label": label }}
      />
    }
    label={
      <span className={styles.optionCopy}>
        <span className={styles.optionTitle}>{label}</span>
        {description && (
          <span className={styles.optionDescription}>{description}</span>
        )}
      </span>
    }
  />
);

export interface PolyFormActionRowProps {
  children: ReactNode;
  className?: string;
  testId?: string;
}

export const PolyFormActionRow = ({
  children,
  className,
  testId,
}: Readonly<PolyFormActionRowProps>): JSX.Element => (
  <div
    className={joinClasses(styles.actionRow, className)}
    data-test-id={testId}
  >
    {children}
  </div>
);

export interface PolyFormActionButtonProps extends Omit<ButtonProps, "color"> {
  appearance?: "primary" | "secondary" | "teal" | "green";
}

export const PolyFormActionButton = ({
  appearance = "primary",
  className,
  ...props
}: Readonly<PolyFormActionButtonProps>): JSX.Element => (
  <Button
    {...props}
    className={joinClasses(
      styles.actionButton,
      styles[
        `actionButton${appearance[0].toUpperCase()}${appearance.slice(1)}`
      ],
      className,
    )}
  />
);

export interface PolyFormFillTestDataButtonProps extends Omit<
  PolyFormActionButtonProps,
  "appearance" | "children" | "onClick" | "startIcon" | "type"
> {
  onClick: () => void | Promise<void>;
  onLoadingChange?: (loading: boolean) => void;
  label?: ReactNode;
  loadingLabel?: ReactNode;
  loadingAriaLabel?: string;
}

/** Shared async fill-data action with a button-level progress indicator. */
export const PolyFormFillTestDataButton = ({
  onClick,
  onLoadingChange,
  label = "Fill test data",
  loadingLabel = "Filling test data…",
  loadingAriaLabel = "Filling test data",
  disabled = false,
  ...props
}: Readonly<PolyFormFillTestDataButtonProps>): JSX.Element => {
  const [loading, setLoading] = useState(false);

  const handleClick = async (): Promise<void> => {
    if (loading || disabled) return;

    setLoading(true);
    onLoadingChange?.(true);
    try {
      if (typeof window !== "undefined" && window.requestAnimationFrame) {
        await new Promise<void>((resolve) =>
          window.requestAnimationFrame(() => resolve()),
        );
      }
      await onClick();
      if (typeof window !== "undefined" && window.requestAnimationFrame) {
        await new Promise<void>((resolve) =>
          window.requestAnimationFrame(() => resolve()),
        );
      }
    } finally {
      setLoading(false);
      onLoadingChange?.(false);
    }
  };

  return (
    <PolyFormActionButton
      {...props}
      type="button"
      appearance="secondary"
      startIcon={
        loading ? (
          <CircularProgress
            size={16}
            color="inherit"
            aria-label={loadingAriaLabel}
          />
        ) : (
          <AutoAwesomeOutlinedIcon />
        )
      }
      onClick={() => void handleClick()}
      disabled={disabled || loading}
    >
      {loading ? loadingLabel : label}
    </PolyFormActionButton>
  );
};

export interface PolyFormLayoutProps {
  children: ReactNode;
  className?: string;
  testId?: string;
}

export const PolyFormLayout = ({
  children,
  className,
  testId,
}: Readonly<PolyFormLayoutProps>): JSX.Element => (
  <div className={joinClasses(styles.layout, className)} data-test-id={testId}>
    {children}
  </div>
);

export interface PolyFormGridFrameProps {
  children: ReactNode;
  className?: string;
  flushTop?: boolean;
}

/** Consistent sizing wrapper for data grids embedded in a PolyForm card. */
export const PolyFormGridFrame = ({
  children,
  className,
  flushTop = false,
}: Readonly<PolyFormGridFrameProps>): JSX.Element => (
  <div
    className={joinClasses(
      styles.gridFrame,
      flushTop ? styles.gridFrameFlushTop : undefined,
      className,
    )}
  >
    {children}
  </div>
);

export default PolyFormCardGrid;
