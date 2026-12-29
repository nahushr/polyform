import { useState } from "react";
import { AutocompleteInput } from "@simplishelf/polyform";

export function AutocompleteDemo() {
  const [country, setCountry] = useState("United States");
  return (
    <div style={{ maxWidth: 360 }}>
      <AutocompleteInput
        label="Country"
        options={[
          { value: "United States", label: "United States" },
          { value: "Canada", label: "Canada" },
          { value: "United Kingdom", label: "United Kingdom" },
          { value: "Germany", label: "Germany" },
          { value: "India", label: "India" },
        ]}
        value={country}
        onChange={(next) => setCountry(String(next ?? ""))}
      />
    </div>
  );
}
