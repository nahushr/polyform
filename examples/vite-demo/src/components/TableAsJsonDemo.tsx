import { TableAsJson } from "@simplishelf/polyform";

const SAMPLE_PAYLOAD = {
  orderId: "ORD-2026-4819",
  status: "processing",
  paid: true,
  total: 388.24,
  discount: null,
  customer: {
    name: "Jordan Taylor",
    email: "jordan.taylor@example.com",
    verified: true,
    country: "United States",
  },
  items: [
    { sku: "NS-TSJ-204-SM", title: "Trail Shell Jacket", qty: 1, price: 228 },
    { sku: "NS-HPK-118-OS", title: "Ridge Hiker Pack", qty: 1, price: 148 },
  ],
  shipping: {
    carrier: "FedEx",
    city: "San Francisco",
    state: "CA",
    requiresSignature: false,
  },
  tags: ["priority", "fragile", "requires-shipping"],
};

export function TableAsJsonDemo() {
  return (
    <TableAsJson
      data={SAMPLE_PAYLOAD}
      showCopyButton
    />
  );
}
