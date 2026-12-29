import { useState } from "react";
import { LogoButtonGrid, type LogoButtonItem } from "@simplishelf/polyform";

const logoButtonGridItems: readonly LogoButtonItem[] = [
  { id: "stripe", title: "Stripe", subtitle: "Payment Gateway", logo: "S", logoBg: "#635bff", connected: true },
  { id: "razorpay", title: "Razorpay", subtitle: "Payment Gateway", logo: "R", logoBg: "#0c2451", connected: true },
  { id: "paypal", title: "PayPal", subtitle: "Payment Gateway", logo: "P", logoBg: "#003087", connected: false },
  { id: "brevo", title: "Brevo", subtitle: "Transactional Email", logo: "B", logoBg: "#0b3d2e", connected: true },
  { id: "shippo", title: "Shippo", subtitle: "Shipping Rates", logo: "Sp", logoBg: "#155e4b", connected: true },
  { id: "groq", title: "Groq Cloud", subtitle: "AI API Provider", logo: "G", logoBg: "#c2410c", connected: true },
];

export function LogoButtonGridDemo() {
  const [selected, setSelected] = useState("stripe");
  return (
    <LogoButtonGrid
      selectedId={selected}
      onSelect={setSelected}
      items={logoButtonGridItems}
    />
  );
}
