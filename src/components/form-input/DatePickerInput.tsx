import { forwardRef } from "react";
import { type TextFieldProps, AppTextField } from "../material-ui-component-wrappers";
import { parseDateForInput } from "../../utils/dateTimeHelper";
import { toLocalDateInputValue } from "../../utils/dateFormat";
import styles from "../../styles/FormInput.module.scss";

export interface DatePickerInputProps extends Omit<TextFieldProps, "value" | "onChange" | "variant" | "margin" | "size"> {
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

export const parseDateValue = (value: Date | string | null | undefined): Date | null => parseDateForInput(value);

const DatePickerInput = forwardRef<HTMLDivElement, DatePickerInputProps>(({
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
  placeholder,
  className,
  format: _format,
  ...props
}, ref) => {
  const currentValue = parseDateValue(value);
  return (
    <AppTextField
      ref={ref}
      type="date"
      label={label}
      value={toLocalDateInputValue(currentValue)}
      onChange={(event) => {
        const next = event.target.value;
        onChange(next ? new Date(`${next}T00:00:00`) : null);
      }}
      disabled={disabled}
      required={required}
      error={error}
      helperText={helperText}
      placeholder={placeholder}
      variant={variant}
      margin={margin}
      size={size}
      fullWidth
      className={`${variant === "outlined" ? styles["outlined-input"] : styles["filled-input"]} ${styles["date-picker-input"]} ${className ?? ""}`.trim()}
      InputLabelProps={{ shrink: true, ...props.InputLabelProps }}
      inputProps={{
        ...props.inputProps,
        min: minDate ? toLocalDateInputValue(minDate) : props.inputProps?.min,
        max: maxDate ? toLocalDateInputValue(maxDate) : props.inputProps?.max,
        "aria-label": label,
      }}
      InputProps={{
        ...(variant === "filled" ? { disableUnderline: true } : {}),
        ...props.InputProps,
      }}
      {...props}
    />
  );
});

DatePickerInput.displayName = "DatePickerInput";
export default DatePickerInput;
