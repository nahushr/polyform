import { useState } from "react";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import LabelOutlinedIcon from "@mui/icons-material/LabelOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import StarOutlineRoundedIcon from "@mui/icons-material/StarOutlineRounded";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import { OpsChip } from "@simplishelf/polyform";

const rowStyle = { display: "flex", flexWrap: "wrap" as const, alignItems: "center", gap: 8 };
const groupLabelStyle = {
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: "0.06em",
  textTransform: "uppercase" as const,
  color: "#5c7268",
  marginBottom: 6,
};

export function OpsChipDemo(): JSX.Element {
  const [selected, setSelected] = useState<string>("all");

  return (
    <div style={{ display: "grid", gap: 18, width: "100%" }}>
      <div>
        <div style={groupLabelStyle}>Variants (Soft · Outlined · Solid)</div>
        <div style={rowStyle}>
          <OpsChip label="Soft teal" tone="teal" variant="soft" />
          <OpsChip label="Outlined teal" tone="teal" variant="outlined" />
          <OpsChip label="Solid teal" tone="teal" variant="solid" />
          <OpsChip label="Soft blue" tone="blue" variant="soft" />
          <OpsChip label="Outlined blue" tone="blue" variant="outlined" />
          <OpsChip label="Solid blue" tone="blue" variant="solid" />
          <OpsChip label="Soft rose" tone="rose" variant="soft" />
          <OpsChip label="Outlined rose" tone="rose" variant="outlined" />
          <OpsChip label="Solid rose" tone="rose" variant="solid" />
        </div>
      </div>

      <div>
        <div style={groupLabelStyle}>With Icons</div>
        <div style={rowStyle}>
          <OpsChip
            label="Verified"
            tone="green"
            variant="soft"
            leadingIcon={<VerifiedOutlinedIcon sx={{ fontSize: 14 }} />}
          />
          <OpsChip
            label="In Transit"
            tone="blue"
            variant="outlined"
            leadingIcon={<LocalShippingOutlinedIcon sx={{ fontSize: 14 }} />}
          />
          <OpsChip
            label="Priority"
            tone="amber"
            variant="solid"
            leadingIcon={<BoltRoundedIcon sx={{ fontSize: 14 }} />}
          />
          <OpsChip
            label="Protected"
            tone="purple"
            variant="soft"
            leadingIcon={<SecurityOutlinedIcon sx={{ fontSize: 14 }} />}
          />
          <OpsChip
            label="Low Stock"
            tone="orange"
            variant="outlined"
            leadingIcon={<WarningAmberRoundedIcon sx={{ fontSize: 14 }} />}
          />
          <OpsChip
            label="Featured"
            tone="indigo"
            variant="solid"
            leadingIcon={<StarOutlineRoundedIcon sx={{ fontSize: 14 }} />}
          />
          <OpsChip
            label="Failed"
            tone="error"
            variant="soft"
            leadingIcon={<ErrorOutlineRoundedIcon sx={{ fontSize: 14 }} />}
          />
          <OpsChip
            label="Tagged"
            tone="slate"
            variant="outlined"
            leadingIcon={<LabelOutlinedIcon sx={{ fontSize: 14 }} />}
          />
        </div>
      </div>

      <div>
        <div style={groupLabelStyle}>Status Chips</div>
        <div style={rowStyle}>
          <OpsChip
            kind="status"
            value="delivered"
            labels={{ delivered: "Delivered" }}
            colors={{ delivered: "green" }}
            icons={{ delivered: <CheckCircleOutlineRoundedIcon sx={{ fontSize: 14 }} /> }}
          />
          <OpsChip
            kind="status"
            value="processing"
            labels={{ processing: "Processing" }}
            colors={{ processing: "teal" }}
            icons={{ processing: <Inventory2OutlinedIcon sx={{ fontSize: 14 }} /> }}
          />
          <OpsChip
            kind="status"
            value="shipped"
            labels={{ shipped: "Shipped" }}
            colors={{ shipped: "blue" }}
            variant="outlined"
            icons={{ shipped: <LocalShippingOutlinedIcon sx={{ fontSize: 14 }} /> }}
          />
          <OpsChip
            kind="status"
            value="pending"
            labels={{ pending: "Pending review" }}
            colors={{ pending: "amber" }}
            icons={{ pending: <WarningAmberRoundedIcon sx={{ fontSize: 14 }} /> }}
          />
          <OpsChip
            kind="status"
            value="cancelled"
            labels={{ cancelled: "Cancelled" }}
            colors={{ cancelled: "rose" }}
            variant="solid"
            icons={{ cancelled: <ErrorOutlineRoundedIcon sx={{ fontSize: 14 }} /> }}
          />
        </div>
      </div>

      <div>
        <div style={groupLabelStyle}>Counters</div>
        <div style={rowStyle}>
          <OpsChip
            kind="count"
            value={18}
            countLabel="Products"
            tone="green"
            leadingIcon={<Inventory2OutlinedIcon sx={{ fontSize: 14 }} />}
          />
          <OpsChip
            kind="count"
            value={248}
            countLabel="Orders"
            tone="blue"
            variant="outlined"
            leadingIcon={<ShoppingBagOutlinedIcon sx={{ fontSize: 14 }} />}
          />
          <OpsChip
            kind="count"
            value={64}
            countLabel="Shipments"
            tone="purple"
            variant="solid"
            leadingIcon={<LocalShippingOutlinedIcon sx={{ fontSize: 14 }} />}
          />
          <OpsChip
            kind="count"
            value={0}
            countLabel="Returns"
            zeroLabel="No returns"
            tone="slate"
            variant="outlined"
          />
          <OpsChip
            kind="count"
            value={1420}
            countLabel="SKUs"
            color="#0f766e"
          />
        </div>
      </div>

      <div>
        <div style={groupLabelStyle}>All Tones</div>
        <div style={rowStyle}>
          {(["primary", "info", "success", "warning", "error", "purple", "teal", "cyan", "indigo", "orange", "blue", "green", "amber", "rose", "slate", "neutral"] as const).map((tone) => (
            <OpsChip key={tone} label={tone} tone={tone} variant="soft" />
          ))}
        </div>
      </div>

      <div>
        <div style={groupLabelStyle}>Custom Hex Colors (Soft · Outlined · Solid)</div>
        <div style={rowStyle}>
          <OpsChip label="#087d70" color="#087d70" variant="soft" />
          <OpsChip label="#7c3aed" color="#7c3aed" variant="outlined" />
          <OpsChip label="#be185d" color="#be185d" variant="solid" />
          <OpsChip label="#c2410c" color="#c2410c" variant="outlined" leadingIcon={<BoltRoundedIcon sx={{ fontSize: 14 }} />} />
          <OpsChip label="#1e40af" color="#1e40af" variant="solid" leadingIcon={<VerifiedOutlinedIcon sx={{ fontSize: 14 }} />} />
        </div>
      </div>

      <div>
        <div style={groupLabelStyle}>Dual Segment Chips</div>
        <div style={rowStyle}>
          <OpsChip
            kind="dual"
            segments={[
              { label: "Stock", value: 142, tone: "green" },
              { label: "Reserved", value: 18, tone: "amber" },
            ]}
          />
          <OpsChip
            kind="dual"
            segments={[
              { label: "Fragile", value: "Yes", tone: "orange", icon: <WarningAmberRoundedIcon sx={{ fontSize: 13 }} /> },
              { label: "Shipping", value: "Required", tone: "teal", icon: <LocalShippingOutlinedIcon sx={{ fontSize: 13 }} /> },
            ]}
          />
        </div>
      </div>

      <div>
        <div style={groupLabelStyle}>List Chips (With Overflow & Icons)</div>
        <div style={rowStyle}>
          <OpsChip
            kind="list"
            maxItems={4}
            items={[
              { id: "verified", label: "Verified", tone: "green", leadingIcon: <VerifiedOutlinedIcon sx={{ fontSize: 13 }} /> },
              { id: "priority", label: "Priority", tone: "amber", leadingIcon: <BoltRoundedIcon sx={{ fontSize: 13 }} /> },
              { id: "web", label: "Website", tone: "blue", variant: "outlined" },
              { id: "express", label: "Express", tone: "purple", variant: "solid" },
              { id: "wholesale", label: "Wholesale", tone: "teal" },
              { id: "vip", label: "VIP", tone: "rose" },
            ]}
          />
        </div>
      </div>

      <div>
        <div style={groupLabelStyle}>Account Status & Sizes</div>
        <div style={rowStyle}>
          <OpsChip
            kind="account-status"
            value="active"
            accountStatusLabels={{
              active: "Active",
              inactive: "Inactive",
              pending: "Pending",
              locked: "Locked",
              unlocked: "Unlocked",
            }}
            formattedLastLogin="2h ago"
          />
          <OpsChip
            kind="account-status"
            value="locked"
            accountStatusLabels={{
              active: "Active",
              inactive: "Inactive",
              pending: "Pending",
              locked: "Locked",
              unlocked: "Unlocked",
            }}
          />
          <OpsChip label="Small" tone="teal" size="small" leadingIcon={<LabelOutlinedIcon sx={{ fontSize: 13 }} />} />
          <OpsChip label="Medium" tone="teal" size="medium" leadingIcon={<LabelOutlinedIcon sx={{ fontSize: 15 }} />} />
        </div>
      </div>

      <div>
        <div style={groupLabelStyle}>Clickable Filter Chips</div>
        <div style={rowStyle}>
          {(["all", "active", "draft", "archived"] as const).map((item) => (
            <OpsChip
              key={item}
              label={item.charAt(0).toUpperCase() + item.slice(1)}
              tone="teal"
              variant={selected === item ? "solid" : "outlined"}
              leadingIcon={selected === item ? <CheckCircleOutlineRoundedIcon sx={{ fontSize: 14 }} /> : undefined}
              onClick={() => setSelected(item)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
