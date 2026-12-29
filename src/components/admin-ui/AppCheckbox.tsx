import { forwardRef, type InputHTMLAttributes } from "react";
import Checkbox, { type CheckboxProps } from "@mui/material/Checkbox";

export interface AppCheckboxProps extends CheckboxProps {
  /** Compatibility for MUI X's slot API while using MUI 5 Checkbox. */
  slotProps?: {
    htmlInput?: InputHTMLAttributes<HTMLInputElement>;
  };
}

/** Checkbox adapter that accepts both MUI 5 inputProps and MUI X htmlInput slots. */
const AppCheckbox = forwardRef<HTMLButtonElement, AppCheckboxProps>(
  function AppCheckbox({ slotProps, inputProps, ...props }, ref): JSX.Element {
    return (
      <Checkbox
        {...props}
        ref={ref}
        inputProps={{ ...inputProps, ...slotProps?.htmlInput }}
      />
    );
  },
);

AppCheckbox.displayName = "AppCheckbox";

export default AppCheckbox;
