import { useState } from "react";
import { type KeyValueEntry, KeyValueSelectInput } from "@simplishelf/polyform";

export function KeyValueSelectDemo() {
  const [entries, setEntries] = useState<KeyValueEntry[]>([
    { key: "color", value: "emerald" },
  ]);
  return (
    <div style={{ width: "100%" }}>
      <KeyValueSelectInput
        label="Variant attributes"
        value={entries}
        onChange={setEntries}
        keyOptions={[
          { value: "color", label: "Color" },
          { value: "size", label: "Size" },
        ]}
        valueOptionsByKey={{
          color: [
            { value: "emerald", label: "Emerald" },
            { value: "charcoal", label: "Charcoal" },
          ],
          size: [
            { value: "s", label: "Small" },
            { value: "m", label: "Medium" },
            { value: "l", label: "Large" },
          ],
        }}
      />
    </div>
  );
}
