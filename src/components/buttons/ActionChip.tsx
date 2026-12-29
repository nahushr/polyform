import type { ReactNode } from "react";

export type ActionChipTone =
  | "emerald"
  | "blue"
  | "purple"
  | "amber"
  | "red"
  | "slate";

export interface ActionChipProps {
  label: string;
  tone?: ActionChipTone;
  icon?: ReactNode;
  count?: string | number;
  variant?: "soft" | "solid" | "outlined";
  onClick?: () => void;
  disabled?: boolean;
}

const TONE_MAP: Record<ActionChipTone, { bg: string; border: string; text: string; solid: string }> = {
  emerald: { bg: "#eef8f3", border: "#c6e2d5", text: "#087d70", solid: "#087d70" },
  blue: { bg: "#eff6ff", border: "#bfdbfe", text: "#1d4ed8", solid: "#2563eb" },
  purple: { bg: "#f5f3ff", border: "#ddd6fe", text: "#6d28d9", solid: "#7c3aed" },
  amber: { bg: "#fff7ed", border: "#fed7aa", text: "#c2410c", solid: "#d97706" },
  red: { bg: "#fef2f2", border: "#fecaca", text: "#b91c1c", solid: "#dc2626" },
  slate: { bg: "#f1f5f3", border: "#d5e0da", text: "#334b40", solid: "#334155" },
};

/**
 * Versatile status / resource / row-action chip matching OpsCards grid badges
 * and buttons (Shipments, Financials, Payments, Approve, Reject, Fragile, etc.).
 */
const ActionChip = ({
  label,
  tone = "emerald",
  icon,
  count,
  variant = "soft",
  onClick,
  disabled = false,
}: Readonly<ActionChipProps>): JSX.Element => {
  const palette = TONE_MAP[tone];
  const isButton = Boolean(onClick);
  const style = {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 28,
    padding: "0 10px",
    borderRadius: 999,
    border: `1px solid ${variant === "solid" ? palette.solid : palette.border}`,
    background: variant === "solid" ? palette.solid : variant === "outlined" ? "#ffffff" : palette.bg,
    color: variant === "solid" ? "#ffffff" : palette.text,
    fontSize: 12,
    fontWeight: 600,
    cursor: isButton && !disabled ? "pointer" : "default",
    opacity: disabled ? 0.55 : 1,
    whiteSpace: "nowrap" as const,
  };

  const content = (
    <>
      {icon && <span style={{ display: "inline-flex", alignItems: "center" }}>{icon}</span>}
      <span>{label}</span>
      {count !== undefined && (
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            padding: "0 5px",
            borderRadius: 999,
            background: variant === "solid" ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.06)",
          }}
        >
          {count}
        </span>
      )}
    </>
  );

  if (isButton) {
    return (
      <button type="button" disabled={disabled} onClick={onClick} style={style}>
        {content}
      </button>
    );
  }
  return <span style={style}>{content}</span>;
};

export default ActionChip;
