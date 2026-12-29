import { forwardRef } from "react";
import { AppTextField, type TextFieldProps } from "../material-ui-component-wrappers";
import styles from "../../styles/FormInput.module.scss";
import layoutStyles from "./TimePickerInput.module.scss";
import { toLocalDateTimeInputValue } from "../../utils/dateFormat";

export interface TimePickerInputProps extends Omit<TextFieldProps, "value" | "onChange" | "variant" | "margin"> {
  value: Date | null | undefined;
  onChange: (value: Date | null) => void;
  label?: string;
  minTime?: Date;
  maxTime?: Date;
  format?: string;
  ampm?: boolean;
  minutesStep?: number;
  variant?: "outlined" | "filled" | "standard";
  margin?: "none" | "dense" | "normal";
}

const timeValue = (date: Date | null | undefined): string => {
  const local = toLocalDateTimeInputValue(date);
  return local ? local.slice(11, 16) : "";
};

const TimePickerInput = forwardRef<HTMLDivElement, TimePickerInputProps>(({
  value,
  onChange,
  label = "Time",
  minTime,
  maxTime,
  minutesStep = 1,
  variant = "outlined",
  margin = "none",
  disabled = false,
  error = false,
  helperText,
  required = false,
  placeholder,
  ...props
}, ref) => (
  <AppTextField
    ref={ref}
    type="time"
    label={label}
    value={timeValue(value)}
    onChange={(event) => {
      const [hours, minutes] = event.target.value.split(":").map(Number);
      if (!event.target.value) {
        onChange(null);
        return;
      }
      const next = value ? new Date(value) : new Date();
      next.setHours(hours ?? 0, minutes ?? 0, 0, 0);
      onChange(next);
    }}
    disabled={disabled}
    error={error}
    helperText={helperText}
    required={required}
    placeholder={placeholder}
    variant={variant}
    margin={margin}
    size="small"
    fullWidth
    className={`${variant === "outlined" ? styles["outlined-input"] : styles["filled-input"]} ${styles["date-picker-input"]} ${layoutStyles.root}`.trim()}
    InputLabelProps={{ shrink: true, ...props.InputLabelProps }}
    InputProps={{ ...(variant === "filled" ? { disableUnderline: true } : {}), ...props.InputProps }}
    inputProps={{
      ...props.inputProps,
      min: minTime ? timeValue(minTime) : props.inputProps?.min,
      max: maxTime ? timeValue(maxTime) : props.inputProps?.max,
      step: Math.max(1, minutesStep) * 60,
      "aria-label": label,
    }}
    {...props}
  />
));

TimePickerInput.displayName = "TimePickerInput";
export default TimePickerInput;
