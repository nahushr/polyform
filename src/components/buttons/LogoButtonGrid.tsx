import type { ReactNode } from "react";

export interface LogoButtonItem {
  id: string;
  title: string;
  subtitle?: string;
  /** Brand badge text or icon element. */
  logo?: ReactNode;
  /** Background color for the rounded square logo badge. */
  logoBg?: string;
  /** Text/icon color inside the logo badge. */
  logoColor?: string;
  /** Shows a green status dot when true, muted grey dot when false. */
  connected?: boolean;
  disabled?: boolean;
}

export interface LogoButtonGridProps {
  items: readonly LogoButtonItem[];
  selectedId?: string;
  onSelect?: (id: string) => void;
  columns?: 2 | 3 | 4;
  className?: string;
}

/**
 * Grid of selectable integration / provider buttons with square rounded
 * logo badges, title, subtitle, and optional status indicator dot.
 */
const LogoButtonGrid = ({
  items,
  selectedId,
  onSelect,
  columns = 3,
  className,
}: Readonly<LogoButtonGridProps>): JSX.Element => (
  <div
    className={className}
    style={{
      display: "grid",
      gridTemplateColumns: `repeat(auto-fill, minmax(${(() => {
    if (columns === 2) {
        return 260;
    }
    else {
        if (columns === 4) {
            return 190;
        }
        else {
            return 220;
        }
    }
})()}px, 1fr))`,
      gap: 10,
      width: "100%",
    }}
  >
    {items.map((item) => {
      const isSelected = selectedId === item.id;
      return (
        <button
          key={item.id}
          type="button"
          disabled={item.disabled}
          aria-pressed={isSelected}
          onClick={() => onSelect?.(item.id)}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            padding: "11px 13px",
            borderRadius: 12,
            border: isSelected ? "1.5px solid #087d70" : "1px solid #e1eae4",
            background: isSelected ? "#f4fbf7" : "#ffffff",
            boxShadow: isSelected ? "0 0 0 3px rgba(8,125,112,0.08)" : "none",
            cursor: item.disabled ? "not-allowed" : "pointer",
            textAlign: "left",
            transition: "all 120ms ease",
            width: "100%",
            boxSizing: "border-box",
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 11, minWidth: 0 }}>
            <span
              style={{
                flex: "0 0 38px",
                width: 38,
                height: 38,
                borderRadius: 10,
                background: item.logoBg ?? "#0f2922",
                color: item.logoColor ?? "#ffffff",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: 15,
              }}
            >
              {item.logo ?? item.title.slice(0, 1).toUpperCase()}
            </span>
            <span style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
              <span
                style={{
                  fontSize: 13.5,
                  fontWeight: 700,
                  color: "#173e2c",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {item.title}
              </span>
              {item.subtitle && (
                <span
                  style={{
                    fontSize: 11.5,
                    color: "#60776c",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {item.subtitle}
                </span>
              )}
            </span>
          </span>
          {item.connected !== undefined && (
            <span
              title={item.connected ? "Connected" : "Not configured"}
              style={{
                flex: "0 0 8px",
                width: 8,
                height: 8,
                borderRadius: 999,
                background: item.connected ? "#16a34a" : "#cbd5e1",
              }}
            />
          )}
        </button>
      );
    })}
  </div>
);

export default LogoButtonGrid;
