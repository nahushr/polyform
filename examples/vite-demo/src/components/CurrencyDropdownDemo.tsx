import { useState } from "react";
import { CurrencyInput } from "@simplishelf/polyform";

export function CurrencyDropdownDemo() {
  const [currency, setCurrency] = useState<string>("USD");
  return (
    <div style={{ maxWidth: 360 }}>
      <CurrencyInput
        label="Settlement currency"
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
      />
    </div>
  );
}
