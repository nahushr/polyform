import { useState } from "react";
import { EmailTemplateSidebarNavigation } from "@simplishelf/polyform";

const emailTemplateSidebarGroups = [
  { id: "account-access", label: "Account & access", templates: [
    { id: "forgot_password", label: "Forgot Password" },
    { id: "welcome_user", label: "Welcome User" },
  ] },
  { id: "messaging", label: "Messaging", templates: [
    { id: "message", label: "Message" },
  ] },
  { id: "payments", label: "Payments", templates: [
    { id: "payment_link", label: "Payment Link" },
    { id: "payment_receipt", label: "Payment Receipt" },
    { id: "storefront_stripe_payment_receipt", label: "Storefront Stripe Payment Receipt" },
    { id: "storefront_paypal_payment_receipt", label: "Storefront Paypal Payment Receipt" },
  ] },
  { id: "sharing", label: "Sharing", templates: [
    { id: "share_product_details", label: "Share Product Details" },
    { id: "share_package_details", label: "Share Package Details" },
    { id: "share_resource_details", label: "Share Resource Details" },
    { id: "share_lead_details", label: "Share Lead Details" },
    { id: "share_pickup_location_details", label: "Share Pickup Location Details" },
    { id: "share_promo_details", label: "Share Promo Details" },
    { id: "share_purchase_order_details", label: "Share Purchase Order Details" },
    { id: "share_shipment_details", label: "Share Shipment Details" },
    { id: "share_return_details", label: "Share Return Details" },
  ] },
  { id: "orders-receipts", label: "Orders & receipts", templates: [
    { id: "purchase_order_confirmation", label: "Purchase Order Confirmation" },
    { id: "storefront_order_confirmation", label: "Storefront Order Confirmation" },
    { id: "order_receipt", label: "Order Receipt" },
    { id: "return_label", label: "Return Label" },
  ] },
  { id: "events", label: "Events", templates: [
    { id: "event_invitation", label: "Event Invitation" },
  ] },
  { id: "imports", label: "Imports", templates: [
    { id: "import_report", label: "Import Report" },
  ] },
  { id: "prospecting-outreach", label: "Prospecting & outreach", templates: [
    { id: "cold_outreach", label: "Cold Outreach" },
  ] },
  { id: "support", label: "Support", templates: [
    { id: "support_ticket_update", label: "Support Ticket Update" },
  ] },
];

export function EmailTemplateSidebarNavigationDemo() {
  const [selectedId, setSelectedId] = useState("storefront_order_confirmation");
  return (
    <div style={{ width: "100%", maxWidth: 360, minHeight: 520, padding: 18, background: "#fff" }}>
      <EmailTemplateSidebarNavigation
        data={{ groups: emailTemplateSidebarGroups }}
        labels={{
          title: "Email & receipt templates",
          navigation: "Email and receipt templates",
          empty: "No templates configured.",
        }}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />
    </div>
  );
}
