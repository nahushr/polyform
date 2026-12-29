import { forwardRef } from "react";

import { type TextFieldProps } from "../material-ui-component-wrappers";
import {
  AppAdapterDateFns,
  AppLocalizationProvider,
  AppTimePicker,
} from "../material-ui-component-wrappers/date-time";

import styles from "../../styles/FormInput.module.scss";
import layoutStyles from "./TimePickerInput.module.scss";

export interface TimePickerInputProps extends Omit<
  TextFieldProps,
  "value" | "onChange" | "variant" | "margin"
> {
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

const TimePickerInput = forwardRef<HTMLDivElement, TimePickerInputProps>(
  (
    {
      value,
      onChange,
      label = "Time",
      minTime,
      maxTime,
      format,
      ampm = true,
      minutesStep = 1,
      variant = "outlined",
      margin = "none",
      disabled = false,
      error = false,
      helperText,
      required = false,
      placeholder,
      ...props
    },
    ref,
  ) => (
    <AppLocalizationProvider dateAdapter={AppAdapterDateFns}>
      <AppTimePicker
        ref={ref}
        label={label}
        value={value ?? null}
        onChange={(nextValue) => onChange(nextValue)}
        minTime={minTime}
        maxTime={maxTime}
        format={format}
        ampm={ampm}
        minutesStep={minutesStep}
        disabled={disabled}
        slotProps={{
          textField: {
            variant,
            margin,
            size: "small",
            fullWidth: true,
            required,
            error,
            helperText,
            placeholder,
            className: `${variant === "outlined" ? styles["outlined-input"] : styles["filled-input"]} ${styles["date-picker-input"]} ${layoutStyles.root}`.trim(),
            InputLabelProps: { shrink: true },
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
        }}
      />
    </AppLocalizationProvider>
  ),
);

TimePickerInput.displayName = "TimePickerInput";

export default TimePickerInput;
