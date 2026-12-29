import { useState } from "react";
import { CardCheckboxGroup } from "@simplishelf/polyform";

export function CardCheckboxGroupDemo() {
  const [selected, setSelected] = useState<string[]>([
    "paypal_balance",
    "paypal_pay_in_4",
    "gpay_express_checkout",
  ]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14, width: "100%" }}>
      <CardCheckboxGroup
        title="PayPal accepted methods"
        accentColor="#1e40af"
        selectedValues={selected}
        onChange={setSelected}
        options={[
          { value: "paypal_balance", label: "PayPal Balance" },
          { value: "paypal_pay_in_4", label: "PayPal Pay in 4" },
          { value: "paypal_credit", label: "PayPal Credit / Monthly" },
          { value: "guest_cards", label: "Guest Credit & Debit Cards" },
          { value: "venmo", label: "Venmo (US)" },
          { value: "apple_pay_paypal", label: "Apple Pay via PayPal" },
          { value: "google_pay_paypal", label: "Google Pay via PayPal" },
          { value: "sepa_debit", label: "SEPA Direct Debit" },
        ]}
      />
      <CardCheckboxGroup
        title="Google Pay accepted methods"
        accentColor="#2563eb"
        selectedValues={selected}
        onChange={setSelected}
        options={[
          { value: "gpay_express_checkout", label: "Google Pay Express Checkout" },
          { value: "saved_visa", label: "Saved Visa Credit Card" },
          { value: "saved_mastercard", label: "Saved Mastercard Credit Card" },
          { value: "saved_amex", label: "Saved Amex Credit Card" },
        ]}
      />
    </div>
  );
}
