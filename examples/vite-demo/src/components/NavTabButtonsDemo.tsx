import { useState } from "react";
import { NavTabButtons, type NavTabItem } from "@simplishelf/polyform";
import AppsOutlinedIcon from "@mui/icons-material/AppsOutlined";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";

const navTabItems: readonly NavTabItem[] = [
  { id: "integrations", label: "Integrations", icon: <AppsOutlinedIcon fontSize="small" />, badge: "6/18" },
  { id: "company", label: "Company profile", icon: <BusinessOutlinedIcon fontSize="small" /> },
  { id: "addresses", label: "Addresses", icon: <PublicOutlinedIcon fontSize="small" />, badge: 2 },
  { id: "features", label: "Features", icon: <TuneOutlinedIcon fontSize="small" />, badge: "5/7" },
  { id: "tickets", label: "Support tickets", icon: <SupportAgentOutlinedIcon fontSize="small" /> },
  { id: "billing", label: "Billing", icon: <ReceiptLongOutlinedIcon fontSize="small" /> },
  { id: "security", label: "Security", icon: <SecurityOutlinedIcon fontSize="small" /> },
];

export function NavTabButtonsDemo() {
  const [active, setActive] = useState("integrations");
  return (
    <NavTabButtons
      activeId={active}
      onChange={setActive}
      ariaLabel="Workspace settings"
      items={navTabItems}
    />
  );
}
