import { useState } from "react";
import { HorizontalTabsNavigation, type HorizontalTabsNavigationItem } from "@simplishelf/polyform";
import ExtensionOutlinedIcon from "@mui/icons-material/ExtensionOutlined";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";

const navigationTabs: readonly HorizontalTabsNavigationItem[] = [
  { id: "integrations", label: "Integrations", icon: <ExtensionOutlinedIcon />, badge: "4/8" },
  { id: "profile", label: "Company profile", icon: <BusinessOutlinedIcon /> },
  { id: "locations", label: "Locations", icon: <LocationOnOutlinedIcon />, badge: 3 },
  { id: "features", label: "Features", icon: <TuneOutlinedIcon />, badge: "12/16" },
  { id: "support", label: "Support", icon: <SupportAgentOutlinedIcon />, badge: 2 },
];

export function HorizontalTabsNavigationDemo() {
  const [selectedId, setSelectedId] = useState("profile");
  return (
    <div style={{ width: "100%", padding: 18, background: "#f7faf8", borderRadius: 12 }}>
      <HorizontalTabsNavigation
        tabs={navigationTabs}
        ariaLabel="Company settings"
        selectedId={selectedId}
        onSelect={setSelectedId}
      />
      <div style={{ padding: "20px 14px", color: "#4e6b5d", fontSize: 14 }}>
        Selected section: <strong>{navigationTabs.find((tab) => tab.id === selectedId)?.label}</strong>
      </div>
    </div>
  );
}
