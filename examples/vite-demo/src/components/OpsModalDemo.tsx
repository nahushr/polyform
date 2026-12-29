import { useState } from "react";
import AssessmentOutlinedIcon from "@mui/icons-material/AssessmentOutlined";
import AssignmentReturnOutlinedIcon from "@mui/icons-material/AssignmentReturnOutlined";
import ChatBubbleOutlineRoundedIcon from "@mui/icons-material/ChatBubbleOutlineRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import PeopleOutlineRoundedIcon from "@mui/icons-material/PeopleOutlineRounded";
import PersonAddAltOutlinedIcon from "@mui/icons-material/PersonAddAltOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import SaveOutlinedIcon from "@mui/icons-material/SaveOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import WarehouseOutlinedIcon from "@mui/icons-material/WarehouseOutlined";
import WidgetsOutlinedIcon from "@mui/icons-material/WidgetsOutlined";
import {
  OpsChip,
  OpsModal,
  OpsModalContent,
  PolyFormButton,
  type OpsModalTab,
} from "@simplishelf/polyform";

const MODAL_TABS: readonly OpsModalTab[] = [
  { id: "overview", text: "Overview", icon: <DashboardOutlinedIcon fontSize="small" /> },
  { id: "products", text: "Products", count: 142, icon: <Inventory2OutlinedIcon fontSize="small" /> },
  { id: "orders", text: "Orders", count: 118, icon: <ReceiptLongOutlinedIcon fontSize="small" /> },
  { id: "shipments", text: "Shipments", count: 64, icon: <LocalShippingOutlinedIcon fontSize="small" /> },
  { id: "payments", text: "Payments", count: 87, icon: <CreditCardOutlinedIcon fontSize="small" /> },
  { id: "customers", text: "Customers", count: 320, icon: <PeopleOutlineRoundedIcon fontSize="small" /> },
  { id: "leads", text: "Leads", count: 18, icon: <PersonAddAltOutlinedIcon fontSize="small" /> },
  { id: "messages", text: "Messages", count: 36, icon: <ChatBubbleOutlineRoundedIcon fontSize="small" /> },
  { id: "fulfillment", text: "Fulfillment", count: 12, icon: <WarehouseOutlinedIcon fontSize="small" /> },
  { id: "packages", text: "Packages", count: 32, icon: <WidgetsOutlinedIcon fontSize="small" /> },
  { id: "promotions", text: "Promotions", count: 9, icon: <LocalOfferOutlinedIcon fontSize="small" /> },
  { id: "returns", text: "Returns", count: 5, icon: <AssignmentReturnOutlinedIcon fontSize="small" /> },
  { id: "analytics", text: "Analytics", count: 24, icon: <AssessmentOutlinedIcon fontSize="small" /> },
  { id: "security", text: "Security", count: 3, icon: <SecurityOutlinedIcon fontSize="small" /> },
  { id: "settings", text: "Settings", icon: <SettingsOutlinedIcon fontSize="small" /> },
];

export function OpsModalDemo(): JSX.Element {
  const [simpleOpen, setSimpleOpen] = useState(false);
  const [tabsOpen, setTabsOpen] = useState(false);
  const [customOpen, setCustomOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  const currentTab = MODAL_TABS.find((tab) => tab.id === activeTab) ?? MODAL_TABS[0];

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
      <PolyFormButton onClick={() => setSimpleOpen(true)}>
        Open details modal
      </PolyFormButton>
      <PolyFormButton variant="outlined" onClick={() => setTabsOpen(true)}>
        Open tabbed modal (15 tabs)
      </PolyFormButton>
      <PolyFormButton variant="secondary" onClick={() => setCustomOpen(true)}>
        Custom header & footer modal
      </PolyFormButton>

      <OpsModal
        open={simpleOpen}
        onClose={() => setSimpleOpen(false)}
        title="Shipment details"
        subtitle="Order ORD-2048 · carrier pickup scheduled"
        closeButtonLabel="Close shipment details"
        actions={<PolyFormButton onClick={() => setSimpleOpen(false)}>Done</PolyFormButton>}
      >
        <OpsModalContent>
          <p style={{ margin: 0 }}>Your shipment is packed and ready for pickup at the Northstar warehouse.</p>
        </OpsModalContent>
      </OpsModal>

      <OpsModal
        open={tabsOpen}
        onClose={() => setTabsOpen(false)}
        maxWidth="lg"
        fullWidth
        title="Workspace inspector"
        subtitle="Browse all 15 modules with scrollable tabs, icons, and live record counts."
        closeButtonLabel="Close workspace inspector"
        tabs={MODAL_TABS}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        tabListLabel="Workspace sections"
        actions={
          <PolyFormButton onClick={() => setTabsOpen(false)}>Done</PolyFormButton>
        }
      >
        <OpsModalContent>
          <div style={{ display: "grid", gap: 8 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#173e2c", fontWeight: 700, fontSize: 16 }}>
              {currentTab?.icon}
              <span>{currentTab?.text}</span>
              {currentTab?.count != null && (
                <span style={{ padding: "2px 8px", borderRadius: 999, background: "#eef8f3", color: "#087d70", fontSize: 12, fontWeight: 700 }}>
                  {currentTab.count}
                </span>
              )}
            </div>
            <p style={{ margin: 0, color: "#5c7268", fontSize: 14 }}>
              Showing details for the <strong>{currentTab?.text}</strong> tab
              {currentTab?.count != null ? ` (${currentTab.count} records)` : ""}.
            </p>
          </div>
        </OpsModalContent>
      </OpsModal>

      <OpsModal
        open={customOpen}
        onClose={() => setCustomOpen(false)}
        maxWidth="md"
        fullWidth
        closeButtonLabel="Close storefront modal"
        title={
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 40,
                height: 40,
                borderRadius: 10,
                background: "linear-gradient(135deg, #087d70, #0d9488)",
                color: "#ffffff",
                flexShrink: 0,
              }}
            >
              <StorefrontOutlinedIcon fontSize="small" />
            </span>
            <div style={{ display: "grid", gap: 2 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                <span style={{ fontSize: 17, fontWeight: 750, color: "#173e2c" }}>
                  Northstar Storefront Release
                </span>
                <OpsChip label="Ready" tone="green" variant="soft" size="small" />
              </div>
              <span style={{ fontSize: 12.5, fontWeight: 400, color: "#5c7268" }}>
                v2.4.0 · Last edited 4 minutes ago by Alex Vance
              </span>
            </div>
          </div>
        }
        actions={
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              width: "100%",
              flexWrap: "wrap",
            }}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12.5, color: "#5c7268" }}>
              <CheckCircleOutlineRoundedIcon sx={{ fontSize: 16, color: "#087d70" }} />
              All 12 checks passed
            </span>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
              <PolyFormButton
                variant="danger"
                startIcon={<DeleteOutlineOutlinedIcon fontSize="small" />}
                onClick={() => setCustomOpen(false)}
              >
                Discard
              </PolyFormButton>
              <PolyFormButton
                variant="outlined"
                startIcon={<SaveOutlinedIcon fontSize="small" />}
                onClick={() => setCustomOpen(false)}
              >
                Save draft
              </PolyFormButton>
              <PolyFormButton onClick={() => setCustomOpen(false)}>
                Publish release
              </PolyFormButton>
            </div>
          </div>
        }
      >
        <OpsModalContent>
          <div style={{ display: "grid", gap: 12 }}>
            <p style={{ margin: 0, color: "#2e463b", fontSize: 14, lineHeight: 1.6 }}>
              This modal demonstrates a custom icon header with a status chip and metadata line,
              paired with a split footer containing a status indicator on the left and danger,
              outlined, and primary actions on the right.
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
                gap: 10,
              }}
            >
              {[
                { label: "Target region", value: "Global CDN" },
                { label: "Templates updated", value: "7 pages" },
                { label: "Rollback window", value: "30 days" },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    padding: "10px 12px",
                    borderRadius: 10,
                    border: "1px solid #dce9df",
                    background: "#f8fbf9",
                  }}
                >
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#64748b", textTransform: "uppercase" }}>
                    {item.label}
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#173e2c", marginTop: 2 }}>
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </OpsModalContent>
      </OpsModal>
    </div>
  );
}
