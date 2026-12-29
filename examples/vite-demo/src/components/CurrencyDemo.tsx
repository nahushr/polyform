import { useState } from "react";
import { CurrencyNumberInput } from "@simplishelf/polyform";

export function CurrencyDemo() {
  const [values, setValues] = useState<Record<string, string>>({
    USD: "189.50",
    EUR: "174.00",
    GBP: "149.99",
    INR: "15800",
    JPY: "28500",
    CAD: "259.00",
  });
  const currencies = [
    { code: "USD", label: "US Dollar", flag: "🇺🇸", symbol: "$" },
    { code: "EUR", label: "Euro", flag: "🇪🇺", symbol: "€" },
    { code: "GBP", label: "British Pound", flag: "🇬🇧", symbol: "£" },
    { code: "INR", label: "Indian Rupee", flag: "🇮🇳", symbol: "₹" },
    { code: "JPY", label: "Japanese Yen", flag: "🇯🇵", symbol: "¥" },
    { code: "CAD", label: "Canadian Dollar", flag: "🇨🇦", symbol: "CA$" },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
      {currencies.map(({ code, label, flag, symbol }) => (
        <CurrencyNumberInput
          key={code}
          label={`${label} (${code})`}
          currency={code}
          flag={flag}
          symbol={symbol}
          value={values[code]}
          onChange={(event) =>
            setValues((current) => ({ ...current, [code]: event.target.value }))
          }
        />
      ))}
    </div>
  );
}
