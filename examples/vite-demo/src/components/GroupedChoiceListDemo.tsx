import { useState } from "react";
import { GroupedChoiceListInput } from "@simplishelf/polyform";

export function GroupedChoiceListDemo() {
  const [grouped, setGrouped] = useState("fedex-ground");
  return (
    <div style={{ maxWidth: 460 }}>
      <GroupedChoiceListInput
        ariaLabel="Carrier service"
        groups={[
          {
            label: "FedEx",
            options: [
              { value: "fedex-ground", label: "Ground (3–5 days)" },
              { value: "fedex-2day", label: "2Day (Guaranteed)" },
            ],
          },
          {
            label: "UPS",
            options: [{ value: "ups-ground", label: "UPS Ground (3–5 days)" }],
          },
        ]}
        value={grouped}
        onChange={setGrouped}
      />
    </div>
  );
}
