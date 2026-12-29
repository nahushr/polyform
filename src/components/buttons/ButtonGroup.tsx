import type { ReactNode } from "react";

export interface ButtonGroupItem {
  id: string;
  label: string;
  icon?: ReactNode;
  badge?: string | number;
  variant?: "default" | "primary" | "outline";
  disabled?: boolean;
  onClick?: () => void;
}

export interface ButtonGroupProps {
  /** Toolbar-style action buttons rendered in a cohesive horizontal bar. */
  items: readonly ButtonGroupItem[];
  /** Currently active item ID (highlights softly in emerald). */
  activeId?: string;
  /** Called when any enabled button is clicked. */
  onSelect?: (id: string) => void;
  className?: string;
}

/**
 * Horizontal button group matching OpsCards data-grid toolbars
 * (e.g., Views, Filter, Columns, Density, Export, + Add).
 */
const ButtonGroup = ({
  items,
  activeId,
  onSelect,
  className,
}: Readonly<ButtonGroupProps>): JSX.Element => (
  <div
    className={className}
    role="group"
    style={{
      display: "inline-flex",
      alignItems: "center",
      flexWrap: "wrap",
      gap: 8,
    }}
  >
    {items.map((item) => {
      const isActive = activeId === item.id;
      const isPrimary = item.variant === "primary";
      return (
        <button
          key={item.id}
          type="button"
          disabled={item.disabled}
          aria-pressed={isActive || undefined}
          onClick={() => {
            item.onClick?.();
            onSelect?.(item.id);
          }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            height: 36,
            padding: "0 13px",
            borderRadius: 999,
            border: isPrimary
              ? "1px solid #087d70"
              : isActive
                ? "1px solid #8fc9b4"
                : "1px solid #dce5df",
            background: isPrimary
              ? "#087d70"
              : isActive
                ? "#eef8f3"
                : "#ffffff",
            color: isPrimary
              ? "#ffffff"
              : isActive
                ? "#087d70"
                : "#263d33",
            fontSize: 13,
            fontWeight: 600,
            cursor: item.disabled ? "not-allowed" : "pointer",
            opacity: item.disabled ? 0.55 : 1,
            whiteSpace: "nowrap",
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
                padding: "1px 6px",
                borderRadius: 999,
                background: isPrimary ? "rgba(255,255,255,0.22)" : "#e7f3ec",
                color: isPrimary ? "#ffffff" : "#087d70",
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

export default ButtonGroup;
