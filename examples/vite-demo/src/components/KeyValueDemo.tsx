import { useState } from "react";
import { type KeyValueEntry, KeyValueInput } from "@simplishelf/polyform";

export function KeyValueDemo() {
  const [entries, setEntries] = useState<KeyValueEntry[]>([
    { key: "material", value: "100% Merino Wool" },
    { key: "origin", value: "Made in USA" },
  ]);
  return (
    <div style={{ width: "100%" }}>
      <KeyValueInput
        value={entries}
        onChange={setEntries}
        keyPlaceholder="Attribute"
        valuePlaceholder="Value"
      />
    </div>
  );
}
