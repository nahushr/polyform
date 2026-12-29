import { forwardRef } from "react";
import CurrencyNumberInput, {
  type CurrencyNumberInputProps,
} from "./CurrencyNumberInput";

export type CompactCurrencyNumberInputProps = CurrencyNumberInputProps;

/** Compact currency amount input for forms, tables, and inline price editing. */
const CompactCurrencyNumberInput = forwardRef<
  HTMLDivElement,
  CompactCurrencyNumberInputProps
>(function CompactCurrencyNumberInput(props, ref): JSX.Element {
  return (
    <CurrencyNumberInput
      ref={ref}
      size="small"
      variant="outlined"
      {...props}
    />
  );
});

CompactCurrencyNumberInput.displayName = "CompactCurrencyNumberInput";

export default CompactCurrencyNumberInput;
