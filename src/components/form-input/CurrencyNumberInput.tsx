import { forwardRef } from "react";

import { AppInputAdornment } from "../material-ui-component-wrappers";
import { CURRENCY_OPTIONS, type CurrencyOption } from "../../constants/currency";
import TextFieldInput, { type TextFieldInputProps } from "./TextFieldInput";
import styles from "./CurrencyNumberInput.module.scss";

export interface CurrencyNumberInputProps extends Omit<TextFieldInputProps, "type"> {
  currency?: string | null;
  currencyOptions?: CurrencyOption[];
  /** A compact field for prices and fees inside cards and tables. */
  compact?: boolean;
}

/** The standard numeric field with a fixed, aligned currency flag and symbol. */
const CurrencyNumberInput = forwardRef<HTMLDivElement, CurrencyNumberInputProps>(
  ({ currency = "USD", currencyOptions = CURRENCY_OPTIONS, compact = false, className, InputProps, inputProps, ...props }, ref) => {
    const selectedCurrency = currencyOptions.find((option) => option.value === currency)
      ?? CURRENCY_OPTIONS.find((option) => option.value === currency)
      ?? CURRENCY_OPTIONS.find((option) => option.value === "USD")
      ?? CURRENCY_OPTIONS[0];

    return (
      <TextFieldInput
        {...props}
        ref={ref}
        type="number"
        className={[styles.field, compact ? styles.compact : undefined, className].filter(Boolean).join(" ")}
        inputProps={{ inputMode: "decimal", ...inputProps }}
        InputProps={{
          ...InputProps,
          startAdornment: (
            <AppInputAdornment position="start" className={styles.adornment}>
              <span className={styles.flag} role="img" aria-label={`${selectedCurrency.code} currency`}>{selectedCurrency.flag}</span>
              <span className={styles.symbol} aria-hidden="true">{selectedCurrency.symbol}</span>
            </AppInputAdornment>
          ),
        }}
      />
    );
  },
);

CurrencyNumberInput.displayName = "CurrencyNumberInput";

export default CurrencyNumberInput;
