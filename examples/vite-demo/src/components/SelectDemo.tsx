import { useState } from "react";
import { SelectInput } from "@simplishelf/polyform";

export function SelectDemo() {
  const [status, setStatus] = useState("qualified");
  return (
    <div style={{ maxWidth: 360 }}>
      <SelectInput
        label="Lead status"
        options={[
          { value: "new", label: "New" },
          { value: "qualified", label: "Qualified" },
          { value: "proposal", label: "Proposal" },
          { value: "won", label: "Won" },
        ]}
        value={status}
        onChange={(event) => setStatus(String(event.target.value))}
      />
    </div>
  );
}
