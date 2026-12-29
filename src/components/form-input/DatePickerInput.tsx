import { forwardRef, useCallback, useMemo } from "react";

import { type TextFieldProps } from "../material-ui-component-wrappers";
import {
  AppAdapterDateFns,
  AppDatePicker,
  AppLocalizationProvider,
} from "../material-ui-component-wrappers/date-time";
import { parseDateForInput } from "@/utils/dateTimeHelper";

import styles from "../../styles/FormInput.module.scss";

export interface DatePickerInputProps extends Omit<
  TextFieldProps,
  "value" | "onChange" | "variant" | "margin" | "size"
> {
  value: Date | string | null | undefined;
  onChange: (value: Date | null) => void;
  label?: string;
  minDate?: Date;
  maxDate?: Date;
  variant?: "outlined" | "filled" | "standard";
  margin?: "none" | "dense" | "normal";
  size?: "small" | "medium";
  format?: string;
  className?: string;
}

/**
 * Safely parse a date value from string, Date, or null/undefined
 */
export const parseDateValue = (
  val: Date | string | null | undefined,
): Date | null => parseDateForInput(val);

/**
 * DatePickerInput - A modern date picker built on ../material-ui-component-wrappers/date-time
 * Styled to match the OpsCards design system with compact height, rounded borders,
 * brand teal accents, and custom calendar popup styling.
 */
const DatePickerInput = forwardRef<HTMLDivElement, DatePickerInputProps>(
  (
    {
      value,
      onChange,
      label = "Date",
      minDate,
      maxDate,
      variant = "outlined",
      margin = "none",
      size = "small",
      disabled = false,
      error = false,
      helperText,
      required = false,
      format = "MM/dd/yyyy",
      placeholder,
      className,
      ...props
    },
    ref,
  ) => {
    // Parse value to Date safely
    const currentDate = useMemo(() => parseDateValue(value), [value]);

    const handleDateChange = useCallback(
      (newDate: Date | null) => {
        if (!newDate || Number.isNaN(newDate.getTime())) {
          onChange(null);
        } else {
          onChange(newDate);
        }
      },
      [onChange],
    );

    const inputStyleClass =
      variant === "outlined" ? styles["outlined-input"] : styles["filled-input"];

    return (
      <AppLocalizationProvider dateAdapter={AppAdapterDateFns}>
        <AppDatePicker
          ref={ref}
          label={label}
          value={currentDate}
          onChange={handleDateChange}
          disabled={disabled}
          minDate={minDate}
          maxDate={maxDate}
          format={format}
          slotProps={{
            textField: {
              variant,
              margin,
              size,
              fullWidth: true,
              required,
              error,
              helperText,
              placeholder,
              className: `${inputStyleClass} ${styles["date-picker-input"]} ${className || ""}`.trim(),
              InputLabelProps: {
                shrink: true,
              },
              InputProps: {
                ...(variant === "filled" ? { disableUnderline: true } : {}),
                ...props.InputProps,
              },
              ...props,
            },
            popper: {
              className: styles["date-picker-popper"],
            },
            desktopPaper: {
              className: styles["date-picker-paper"],
            },
            mobilePaper: {
              className: styles["date-picker-paper"],
            },
          }}
        />
      </AppLocalizationProvider>
    );
  },
);

DatePickerInput.displayName = "DatePickerInput";

export default DatePickerInput;
