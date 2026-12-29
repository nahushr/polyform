import { useState } from "react";
import { MultiSelectInput } from "@simplishelf/polyform";

export function MultiSelectDemo() {
  const [value, setValue] = useState<Array<string | number>>([
    "stripe",
    "razorpay",
    "paypal",
    "gpay",
  ]);
  return (
    <div style={{ maxWidth: 480 }}>
      <MultiSelectInput
        label="Payment gateways"
        placeholder="Select gateways..."
        options={[
          { value: "stripe", label: "Stripe" },
          { value: "razorpay", label: "Razorpay" },
          { value: "paypal", label: "PayPal" },
          { value: "gpay", label: "Google Pay" },
          { value: "applepay", label: "Apple Pay" },
          { value: "klarna", label: "Klarna" },
        ]}
        value={value}
        onChange={setValue}
      />
    </div>
  );
}
