import { forwardRef, useMemo } from "react";
import {
  AppAutocomplete,
  AppBox,
  AppTextField,
  type TextFieldProps,
} from "../material-ui-component-wrappers";
import { TIMEZONE_OPTIONS } from "../../constants/timezones";
import { toLocalDateTimeInputValue } from "../../utils/dateFormat";
import styles from "../../styles/FormInput.module.scss";
import layoutStyles from "./DateTimePickerInput.module.scss";

export { TIMEZONE_OPTIONS };
export type TimezoneValue = (typeof TIMEZONE_OPTIONS)[number]["value"] | string;
export interface DateTimeValue { dateTime: Date | null; timezone: string; }

export interface DateTimePickerInputProps extends Omit<TextFieldProps, "value" | "onChange" | "variant" | "margin"> {
  value: DateTimeValue | null;
  onChange: (value: DateTimeValue) => void;
  dateTimeLabel?: string;
  timezoneLabel?: string;
  minDateTime?: Date;
  maxDateTime?: Date;
  /** Optional timezone to use when the caller has not supplied a value. */
  defaultTimezone?: string;
  variant?: "outlined" | "filled" | "standard";
  margin?: "none" | "dense" | "normal";
  layout?: "vertical" | "horizontal";
  hideTimezone?: boolean;
}

const DateTimePickerInput = forwardRef<HTMLDivElement, DateTimePickerInputProps>(({
  value,
  onChange,
  dateTimeLabel = "Date & Time",
  timezoneLabel = "Timezone",
  minDateTime,
  maxDateTime,
  defaultTimezone,
  variant = "outlined",
  margin = "none",
  layout = "vertical",
  disabled = false,
  error = false,
  helperText,
  required = false,
  hideTimezone = false,
  className,
  ...props
}, ref) => {
  const dateTime = value?.dateTime ?? null;
  const timezone = value?.timezone ?? defaultTimezone ?? "";
  const selectedTimezone = useMemo(
    () => TIMEZONE_OPTIONS.find((item) => item.value === timezone) ?? (timezone ? { value: timezone, label: timezone } : null),
    [timezone],
  );
  const inputClass = variant === "outlined" ? styles["outlined-input"] : styles["filled-input"];
  return (
    <AppBox
      ref={ref}
      className={[layout === "horizontal" ? layoutStyles["date-time-horizontal"] : layoutStyles["date-time-vertical"], className].filter(Boolean).join(" ")}
    >
      <AppTextField
        type="datetime-local"
        label={dateTimeLabel}
        value={toLocalDateTimeInputValue(dateTime)}
        onChange={(event) => {
          const next = event.target.value;
          onChange({ dateTime: next ? new Date(next) : null, timezone });
        }}
        disabled={disabled}
        error={error}
        helperText={helperText}
        required={required}
        variant={variant}
        margin={margin}
        size="small"
        fullWidth
        className={`${inputClass} ${styles["date-picker-input"]}`}
        InputLabelProps={{ shrink: true, ...props.InputLabelProps }}
        InputProps={{ ...(variant === "filled" ? { disableUnderline: true } : {}), ...props.InputProps }}
        inputProps={{
          ...props.inputProps,
          min: minDateTime ? toLocalDateTimeInputValue(minDateTime) : props.inputProps?.min,
          max: maxDateTime ? toLocalDateTimeInputValue(maxDateTime) : props.inputProps?.max,
          "aria-label": dateTimeLabel,
        }}
        {...props}
      />
      {!hideTimezone && (
        <AppAutocomplete
          value={selectedTimezone}
          onChange={(_event, nextValue) => onChange({ dateTime, timezone: nextValue?.value ?? timezone })}
          options={[...TIMEZONE_OPTIONS]}
          getOptionLabel={(option) => option.label}
          isOptionEqualToValue={(option, selected) => option.value === selected.value}
          disabled={disabled}
          disableClearable={Boolean(timezone)}
          renderInput={(params) => (
            <AppTextField
              {...params}
              label={timezoneLabel}
              variant={variant}
              margin={margin}
              required={required}
              className={styles["filled-input"]}
              InputLabelProps={{ ...params.InputLabelProps, shrink: true }}
              InputProps={{ ...params.InputProps, disableUnderline: variant === "filled" }}
            />
          )}
        />
      )}
    </AppBox>
  );
});

DateTimePickerInput.displayName = "DateTimePickerInput";
export default DateTimePickerInput;
