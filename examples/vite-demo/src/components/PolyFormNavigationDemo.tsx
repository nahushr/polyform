import { useState } from "react";
import { PolyFormNavigation } from "@simplishelf/polyform";
import navigationDemoStyles from "../styles/NavigationDemo.module.scss";

const polyFormNavigationSections = [
  { id: "workspace", label: "Workspace", entries: [
    { id: "dashboard", label: "Dashboard", icon: "dashboard" },
    { id: "users", label: "Users", icon: "users", count: 24 },
    { id: "groups", label: "User Groups", icon: "groups", count: 8 },
    { id: "messages", label: "Messages", icon: "messages", count: 36 },
    { id: "leads", label: "Leads", icon: "leads", count: 18 },
  ] },
  { id: "catalog", label: "Catalog", entries: [
    { id: "products", label: "Products", icon: "products", count: 142 },
    { id: "packages", label: "Packages", icon: "package", count: 32 },
    { id: "pickup-locations", label: "Pickup Locations", icon: "location", count: 12 },
    { id: "promos", label: "Promotions", icon: "promos", count: 9 },
  ] },
  { id: "fulfillment", label: "Orders & fulfillment", entries: [
    { id: "purchase-orders", label: "Purchase Orders", icon: "orders", count: 42 },
    { id: "orders", label: "Orders", icon: "orders", count: 118 },
    { id: "shipments", label: "Shipments", icon: "shipments", count: 64 },
    { id: "payments", label: "Payments", icon: "payments", count: 87 },
  ] },
  { id: "content", label: "Content", entries: [
    { id: "email-templates", label: "Email/Receipt Templates", icon: "email", count: 16 },
    { id: "web-templates", label: "Web Templates", icon: "templates", count: 7 },
  ] },
];

const polyFormNavigationFooterEntries = [
  { id: "settings", label: "Settings", icon: "settings" },
  { id: "support", label: "Support", icon: "help", count: 5 },
  { id: "developer-docs", label: "Developer Docs", icon: "file" },
];

const polyFormNavigationTopBar = {
  accountLabel: "Account settings",
  actions: [
    { id: "assistant", label: "AI assistant", icon: "assistant" as const },
    { id: "todo", label: "Todo list", icon: "todo" as const },
    { id: "calendar", label: "Calendar", icon: "calendar" as const },
    { id: "messages", label: "Messages", icon: "messages" as const, count: 6 },
  ],
  profile: {
    name: "Alex Morgan",
    email: "alex@example.com",
    role: "Administrator",
    items: [
      { id: "profile", label: "User profile", icon: "profile" as const },
      { id: "security", label: "Security", icon: "security" as const },
      { id: "appearance", label: "Appearance", icon: "appearance" as const },
      { id: "logout", label: "Logout", icon: "logout" as const, danger: true },
    ],
  },
};

export function PolyFormNavigationDemo() {
  const [activeEntryId, setActiveEntryId] = useState("dashboard");
  const [page, setPage] = useState<string>();
  const entries = [
    ...polyFormNavigationSections.flatMap((section) => section.entries),
    ...polyFormNavigationFooterEntries,
  ];
  const selected = entries.find((entry) => entry.id === activeEntryId);

  return (
    <PolyFormNavigation
      brand={{ name: "Ultimate Company", mark: "U" }}
      labels={{ navigation: "Main navigation", collapse: "Collapse sidebar", expand: "Expand sidebar", brandMarkAlt: "Ultimate Company mark" }}
      sections={polyFormNavigationSections}
      footerEntries={polyFormNavigationFooterEntries}
      activeEntryId={activeEntryId}
      onNavigate={(entry) => {
        setActiveEntryId(entry.id);
        setPage(undefined);
      }}
      topBar={{
        ...polyFormNavigationTopBar,
        onBrandClick: () => {
          setActiveEntryId("dashboard");
          setPage(undefined);
        },
        onAction: (id) => {
          setPage(polyFormNavigationTopBar.actions.find((action) => action.id === id)?.label ?? id);
        },
        onProfileAction: (id) => {
          setPage(polyFormNavigationTopBar.profile.items.find((item) => item.id === id)?.label ?? id);
        },
      }}
    >
      <section className={navigationDemoStyles.shellContent} aria-label={page ?? selected?.label}>
        <strong>{page ?? selected?.label ?? "Dashboard"} Page</strong>
        {!page && selected?.count != null && <span>Total {selected.label} · {selected.count}</span>}
      </section>
    </PolyFormNavigation>
  );
}
