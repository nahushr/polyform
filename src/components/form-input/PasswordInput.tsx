import { forwardRef, useState } from "react";

import {
  Visibility,
  VisibilityOff,
} from "../material-ui-component-wrappers/icons";
import {
  AppIconButton,
  AppInputAdornment,
  AppTextField,
  type TextFieldProps,
} from "../material-ui-component-wrappers";

import styles from "../../styles/FormInput.module.scss";

export interface PasswordInputProps extends Omit<
  TextFieldProps,
  "variant" | "margin" | "type"
> {
  maxLength?: number;
  variant?: "outlined" | "filled" | "standard";
  margin?: "none" | "dense" | "normal";
  showPasswordToggle?: boolean;
  autocomplete?: "current-password" | "new-password" | "off";
}

/**
 * Custom Password Input component with show/hide toggle
 * Built on top of Material UI TextField with secure password input
 */
const PasswordInput = forwardRef<HTMLDivElement, PasswordInputProps>(
  (
    {
      maxLength,
      variant = "outlined",
      margin = "none",
      fullWidth = true,

      showPasswordToggle = true,
      autocomplete = "current-password",
      className,
      InputLabelProps,
      inputProps,
      ...props
    },
    ref,
  ) => {
    const [showPassword, setShowPassword] = useState(false);

    const handleTogglePassword = (): void => {
      setShowPassword((prev) => !prev);
    };

    const handleMouseDownPassword = (
      event: React.MouseEvent<HTMLButtonElement>,
    ): void => {
      event.preventDefault();
    };

    return (
      <AppTextField
        ref={ref}
        type={showPassword ? "text" : "password"}
        variant={variant}
        margin={margin}
        fullWidth={fullWidth}
        className={[styles["filled-input"], className].filter(Boolean).join(" ")}
        InputLabelProps={{
          shrink: true,
          ...InputLabelProps,
        }}
        inputProps={{
          maxLength,
          autoComplete: autocomplete,
          ...inputProps,
        }}
        InputProps={{
          disableUnderline: true,
          endAdornment: showPasswordToggle ? (
            <AppInputAdornment position="end">
              <AppIconButton data-test-id="src-components-form-input-passwordinput-action-82"
                aria-label="toggle password visibility"
                onClick={handleTogglePassword}
                onMouseDown={handleMouseDownPassword}
                edge="end"
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </AppIconButton>
            </AppInputAdornment>
          ) : undefined,
        }}
        {...props}
      />
    );
  },
);

PasswordInput.displayName = "PasswordInput";

export default PasswordInput;
