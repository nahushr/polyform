import { useState } from "react";
import { FeatureSidebarNavigation } from "@simplishelf/polyform";
import { FeatureIcon } from "./FeatureIcon";

const ClaudeMcpBadge = (): JSX.Element => (
  <svg width="14" height="14" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <rect width="48" height="48" rx="10" fill="#2A1E17" />
    <g stroke="#D97757" strokeWidth="3.2" strokeLinecap="round">
      <line x1="24" y1="11" x2="24" y2="37" />
      <line x1="11" y1="24" x2="37" y2="24" />
      <line x1="14.8" y1="14.8" x2="33.2" y2="33.2" />
      <line x1="33.2" y1="14.8" x2="14.8" y2="33.2" />
      <line x1="19" y1="12" x2="29" y2="36" />
      <line x1="29" y1="12" x2="19" y2="36" />
    </g>
    <circle cx="24" cy="24" r="3.5" fill="#F4A282" />
  </svg>
);

const featureSidebarEntry = (id: string, label: string, icon: string, count: number, reviewed = true, mcpEnabled = false) => ({
  id,
  label,
  icon: <FeatureIcon name={icon} size={16} />,
  count,
  reviewed,
  ...(mcpEnabled ? {
    statusIcon: <ClaudeMcpBadge />,
    statusLabel: "MCP server available — Claude can connect to this tab",
  } : {}),
});

const featureSidebarSections = [
  { id: "commerce", label: "Commerce & Operations", entries: [
    featureSidebarEntry("Product", "Products", "products", 14),
    featureSidebarEntry("Packaging", "Packaging", "package", 6),
    featureSidebarEntry("FulfillmentCenters", "Fulfillment Centers", "shipping", 6),
    featureSidebarEntry("Order", "Orders", "orders", 10),
    featureSidebarEntry("Shipments", "Shipments", "shipping", 8),
    featureSidebarEntry("Payments", "Payments", "payments", 10),
    featureSidebarEntry("Promotions", "Promotions", "products", 3),
  ] },
  { id: "customers", label: "Customers & Communication", entries: [
    featureSidebarEntry("Customer", "Customer/Leads", "customers", 20),
    featureSidebarEntry("User", "User & Identity", "users", 13),
    featureSidebarEntry("Chat", "Chat & Discussions", "chat", 8),
    featureSidebarEntry("SupportContactUs", "Support/Contact Us", "chat", 5),
  ] },
  { id: "storefront", label: "Meetings & Storefront", entries: [
    featureSidebarEntry("Events", "Meetings", "events", 4, true, true),
    featureSidebarEntry("EmailReceiptTemplates", "Email & Receipt Templates", "email", 2, true, true),
    featureSidebarEntry("Content", "Content & Storefront", "content", 4, true, true),
  ] },
  { id: "analytics", label: "Analytics", entries: [
    featureSidebarEntry("Metrics", "Metrics & KPIs", "metrics", 17, true, true),
    featureSidebarEntry("Charts", "Charts & Graphs", "charts", 26, true, true),
  ] },
  { id: "platform", label: "Platform & Components", entries: [
    featureSidebarEntry("Dialog", "Dialogs & Modals", "dialog", 5, false),
    featureSidebarEntry("Miscellaneous", "Miscellaneous", "table", 3, true, true),
    featureSidebarEntry("Integrations", "Integrations & APIs", "integrations", 6, false),
    featureSidebarEntry("Navigation", "Navigation", "navigation", 6, true, true),
    featureSidebarEntry("Primitives", "Primitives & Typography", "table", 2, true, true),
    featureSidebarEntry("toast", "Toast", "help", 1, true, true),
  ] },
];

const featureSidebarQuickLinks = [
  { id: "opscard-feature-sidebar", label: "OpsCardFeatureSidebar" },
  { id: "email-template-sidebar-navigation", label: "EmailTemplateSidebarNavigation" },
  { id: "horizontal-tabs-navigation", label: "HorizontalTabsNavigation" },
  { id: "website-project-sidebar-navigation", label: "WebsiteProjectEditor Sidebar" },
  { id: "ops-card-navigation", label: "OpsCardNavigation" },
  { id: "grid-views-panel", label: "GridViewsPanel" },
];

export function FeatureSidebarNavigationDemo() {
  const [activeEntryId, setActiveEntryId] = useState("Navigation");
  const [quickLinks, setQuickLinks] = useState(featureSidebarQuickLinks);

  return (
    <div style={{ width: 280, maxWidth: "100%", height: "min(760px, 75vh)", minHeight: 520, overflow: "hidden", background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, display: "flex", flexDirection: "column" }}>
      <FeatureSidebarNavigation
        introduction={{ id: "introduction", label: "Introduction", icon: <FeatureIcon name="introduction" size={16} /> }}
        sections={featureSidebarSections}
        activeEntryId={activeEntryId}
        quickLinks={quickLinks}
        labels={{
          navigation: "Feature modules grouped by area",
          featureModules: "Feature Modules",
          inThisFeature: "In this feature",
          reviewed: "Reviewed and finalized",
        }}
        onNavigate={(entry) => {
          setActiveEntryId(entry.id);
          setQuickLinks(entry.id === "Navigation" ? featureSidebarQuickLinks : []);
        }}
        onQuickLinkNavigate={() => undefined}
      />
    </div>
  );
}
