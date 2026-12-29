import { forwardRef } from "react";
import TextField, {
  type TextFieldProps as MuiTextFieldProps,
} from "@mui/material/TextField";

export type AppTextFieldProps = Omit<MuiTextFieldProps, "variant"> & {
  variant?: "outlined" | "filled" | "standard";
};

/** PolyForm's shared text field defaults, built directly on Material UI. */
const OpsFormTextField = forwardRef<HTMLDivElement, AppTextFieldProps>(
  function OpsFormTextField(
    { variant = "outlined", size = "small", fullWidth = true, ...props },
    ref,
  ): JSX.Element {
    const muiProps = { ...props, variant } as MuiTextFieldProps;
    return (
      <TextField {...muiProps} ref={ref} size={size} fullWidth={fullWidth} />
    );
  },
);

OpsFormTextField.displayName = "OpsFormTextField";

export default OpsFormTextField;
