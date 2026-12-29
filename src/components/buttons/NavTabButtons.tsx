import type { ReactNode } from "react";

export interface NavTabItem {
  id: string;
  label: string;
  icon?: ReactNode;
  badge?: string | number;
  disabled?: boolean;
}

export interface NavTabButtonsProps {
  items: readonly NavTabItem[];
  activeId: string;
  onChange: (id: string) => void;
  className?: string;
}

/**
 * Framed horizontal navigation tab buttons with icons and optional counter
 * badges (matching OpsCards CompanySettingsForm top tab bar).
 */
const NavTabButtons = ({
  items,
  activeId,
  onChange,
  className,
}: Readonly<NavTabButtonsProps>): JSX.Element => (
  <div
    className={className}
    role="tablist"
    style={{
      display: "flex",
      alignItems: "center",
      flexWrap: "wrap",
      gap: 8,
      padding: 8,
      borderRadius: 14,
      border: "1px solid #e1eae4",
      background: "#ffffff",
      width: "100%",
      boxSizing: "border-box",
    }}
  >
    {items.map((item) => {
      const isActive = activeId === item.id;
      return (
        <button
          key={item.id}
          type="button"
          role="tab"
          aria-selected={isActive}
          disabled={item.disabled}
          onClick={() => onChange(item.id)}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "9px 14px",
            borderRadius: 10,
            border: "1px solid transparent",
            background: isActive ? "#eef8f3" : "transparent",
            color: isActive ? "#087d70" : "#3a5247",
            fontSize: 13.5,
            fontWeight: isActive ? 700 : 600,
            cursor: item.disabled ? "not-allowed" : "pointer",
            opacity: item.disabled ? 0.5 : 1,
            transition: "all 120ms ease",
          }}
        >
          {item.icon && <span style={{ display: "inline-flex", alignItems: "center" }}>{item.icon}</span>}
          <span>{item.label}</span>
          {item.badge !== undefined && (
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                padding: "2px 8px",
                borderRadius: 999,
                background: isActive ? "#087d70" : "#eef4f0",
                color: isActive ? "#ffffff" : "#4b6358",
              }}
            >
              {item.badge}
            </span>
          )}
        </button>
      );
    })}
  </div>
);

export default NavTabButtons;
