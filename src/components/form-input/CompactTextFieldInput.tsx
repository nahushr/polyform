import { forwardRef } from "react";
import TextFieldInput, { type TextFieldInputProps } from "./TextFieldInput";

export type CompactTextFieldInputProps = TextFieldInputProps;

/** Compact outlined field defaults for dense admin forms and table editors. */
const CompactTextFieldInput = forwardRef<
  HTMLDivElement,
  CompactTextFieldInputProps
>(function CompactTextFieldInput(props, ref): JSX.Element {
  return (
    <TextFieldInput
      ref={ref}
      size="small"
      variant="outlined"
      formatNumber={false}
      {...props}
    />
  );
});

CompactTextFieldInput.displayName = "CompactTextFieldInput";

export default CompactTextFieldInput;
