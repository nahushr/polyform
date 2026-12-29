import { forwardRef } from "react";

import { AppInputAdornment } from "../material-ui-component-wrappers";
import { CURRENCY_OPTIONS, type CurrencyOption } from "../../constants/currency";
import TextFieldInput, { type TextFieldInputProps } from "./TextFieldInput";
import styles from "./CurrencyNumberInput.module.scss";

export interface CurrencyNumberInputProps extends Omit<TextFieldInputProps, "type"> {
  currency?: string | null;
  currencyOptions?: CurrencyOption[];
  /** Optional explicit flag emoji override (e.g. "🇺🇸"). */
  flag?: string;
  /** Optional explicit currency symbol override (e.g. "$"). */
  symbol?: string;
  /** A compact field for prices and fees inside cards and tables. */
  compact?: boolean;
}

/** The standard numeric field with a fixed, aligned currency flag and symbol. */
const CurrencyNumberInput = forwardRef<HTMLDivElement, CurrencyNumberInputProps>(
  ({ currency = "USD", currencyOptions = CURRENCY_OPTIONS, flag, symbol, compact = false, className, InputProps, inputProps, ...props }, ref) => {
    const selectedCurrency = currencyOptions.find((option) => option.value === currency)
      ?? CURRENCY_OPTIONS.find((option) => option.value === currency)
      ?? CURRENCY_OPTIONS.find((option) => option.value === "USD")
      ?? CURRENCY_OPTIONS[0];
    const resolvedFlag = flag ?? selectedCurrency.flag;
    const resolvedSymbol = symbol ?? selectedCurrency.symbol;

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
              {resolvedFlag && (
                <span className={styles.flag} role="img" aria-label={`${selectedCurrency.code} currency`}>
                  {resolvedFlag}
                </span>
              )}
              {resolvedSymbol && (
                <span className={styles.symbol} aria-hidden="true">
                  {resolvedSymbol}
                </span>
              )}
            </AppInputAdornment>
          ),
        }}
      />
    );
  },
);

CurrencyNumberInput.displayName = "CurrencyNumberInput";

export default CurrencyNumberInput;
