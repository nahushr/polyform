import { useState } from "react";
import { RadioGroupInput } from "@simplishelf/polyform";

export function RadioGroupDemo() {
  const [plan, setPlan] = useState<string | number>("pro");
  const [billing, setBilling] = useState<string | number>("annual");
  return (
    <div style={{ display: "grid", gap: 20, maxWidth: 460 }}>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#173e2c", marginBottom: 6 }}>
          Plan tier (vertical)
        </div>
        <RadioGroupInput
          value={plan}
          onChange={setPlan}
          options={[
            { value: "starter", label: "Starter — Free" },
            { value: "pro", label: "Pro — $29/mo" },
            { value: "enterprise", label: "Enterprise — Custom" },
          ]}
        />
      </div>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#173e2c", marginBottom: 6 }}>
          Billing cycle (horizontal)
        </div>
        <RadioGroupInput
          row
          value={billing}
          onChange={setBilling}
          options={[
            { value: "monthly", label: "Monthly" },
            { value: "annual", label: "Annual (Save 20%)" },
          ]}
        />
      </div>
    </div>
  );
}
