import ToggleSwitch from "./ToggleSwitch";

export interface ToggleGroupItem {
  id: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface ToggleGroupListProps {
  title: string;
  subtitle?: string;
  items: readonly ToggleGroupItem[];
  values: Record<string, boolean>;
  onChange: (nextValues: Record<string, boolean>) => void;
  disabled?: boolean;
  className?: string;
}

/**
 * Card-grouped list of toggle switches with live enabled counter badge
 * and quick Enable all / Disable all actions.
 */
const ToggleGroupList = ({
  title,
  subtitle,
  items,
  values,
  onChange,
  disabled = false,
  className,
}: Readonly<ToggleGroupListProps>): JSX.Element => {
  const enabledCount = items.filter((item) => Boolean(values[item.id])).length;

  const setAll = (enabled: boolean): void => {
    const next: Record<string, boolean> = { ...values };
    for (const item of items) {
      if (!item.disabled) next[item.id] = enabled;
    }
    onChange(next);
  };

  return (
    <div
      className={className}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 12,
        width: "100%",
        padding: 16,
        borderRadius: 14,
        border: "1px solid #e1eae4",
        background: "#ffffff",
        boxSizing: "border-box",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 15, fontWeight: 700, color: "#173e2c" }}>{title}</span>
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                padding: "2px 8px",
                borderRadius: 999,
                background: "#eef8f3",
                color: "#087d70",
                border: "1px solid #c6e2d5",
              }}
            >
              {enabledCount}/{items.length}
            </span>
          </div>
          {subtitle && (
            <div style={{ fontSize: 12.5, color: "#60776c", marginTop: 2 }}>{subtitle}</div>
          )}
        </div>
        <div style={{ display: "inline-flex", gap: 6 }}>
          <button
            type="button"
            disabled={disabled}
            onClick={() => setAll(true)}
            style={{
              height: 28,
              padding: "0 10px",
              borderRadius: 7,
              border: "1px solid #d5e5d9",
              background: "#f7fbf8",
              color: "#173e2c",
              fontSize: 12,
              fontWeight: 600,
              cursor: disabled ? "not-allowed" : "pointer",
            }}
          >
            Enable all
          </button>
          <button
            type="button"
            disabled={disabled}
            onClick={() => setAll(false)}
            style={{
              height: 28,
              padding: "0 10px",
              borderRadius: 7,
              border: "1px solid #e1eae4",
              background: "#ffffff",
              color: "#60776c",
              fontSize: 12,
              fontWeight: 600,
              cursor: disabled ? "not-allowed" : "pointer",
            }}
          >
            Disable all
          </button>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {items.map((item) => (
          <ToggleSwitch
            key={item.id}
            label={item.label}
            description={item.description}
            checked={Boolean(values[item.id])}
            disabled={disabled || item.disabled}
            onChange={(checked) => onChange({ ...values, [item.id]: checked })}
          />
        ))}
      </div>
    </div>
  );
};

export default ToggleGroupList;
