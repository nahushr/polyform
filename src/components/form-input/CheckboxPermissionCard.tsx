export interface CheckboxPermissionItem {
  id: string;
  label: string;
  /** Optional permission / identifier key shown muted beside the label. */
  code?: string;
  description?: string;
  disabled?: boolean;
}

export interface CheckboxPermissionCardProps {
  title: string;
  items: readonly CheckboxPermissionItem[];
  selectedIds: readonly string[];
  onChange: (nextSelectedIds: string[]) => void;
  disabled?: boolean;
  className?: string;
}

/**
 * Grouped checkbox permission card with Select all / Deselect all buttons,
 * bold title, subtle code key, and helper description per item
 * (matching OpsCards role & permission checklists).
 */
const CheckboxPermissionCard = ({
  title,
  items,
  selectedIds,
  onChange,
  disabled = false,
  className,
}: Readonly<CheckboxPermissionCardProps>): JSX.Element => {
  const selectedSet = new Set(selectedIds);

  const toggle = (id: string, checked: boolean): void => {
    const next = new Set(selectedSet);
    if (checked) next.add(id);
    else next.delete(id);
    onChange(Array.from(next));
  };

  const selectAll = (): void => {
    onChange(items.filter((item) => !item.disabled).map((item) => item.id));
  };

  const deselectAll = (): void => {
    onChange([]);
  };

  return (
    <div
      className={className}
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        padding: 16,
        borderRadius: 14,
        border: "1px solid #e1eae4",
        background: "#ffffff",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          paddingBottom: 12,
          borderBottom: "1px solid #eef3f0",
        }}
      >
        <span style={{ fontSize: 15, fontWeight: 700, color: "#173e2c" }}>{title}</span>
        <div style={{ display: "inline-flex", gap: 6 }}>
          <button
            type="button"
            disabled={disabled}
            onClick={selectAll}
            style={{
              height: 28,
              padding: "0 10px",
              borderRadius: 7,
              border: "1px solid #dce5df",
              background: "#ffffff",
              color: "#173e2c",
              fontSize: 12,
              fontWeight: 600,
              cursor: disabled ? "not-allowed" : "pointer",
            }}
          >
            Select all
          </button>
          <button
            type="button"
            disabled={disabled}
            onClick={deselectAll}
            style={{
              height: 28,
              padding: "0 10px",
              borderRadius: 7,
              border: "1px solid #eef3f0",
              background: "#f8faf9",
              color: "#6c8277",
              fontSize: 12,
              fontWeight: 600,
              cursor: disabled ? "not-allowed" : "pointer",
            }}
          >
            Deselect all
          </button>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        {items.map((item, idx) => {
          const checked = selectedSet.has(item.id);
          return (
            <label
              key={item.id}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 10,
                padding: "11px 4px",
                borderBottom: idx < items.length - 1 ? "1px solid #f1f5f3" : "none",
                cursor: disabled || item.disabled ? "not-allowed" : "pointer",
                opacity: disabled || item.disabled ? 0.55 : 1,
              }}
            >
              <input
                type="checkbox"
                checked={checked}
                disabled={disabled || item.disabled}
                onChange={(event) => toggle(item.id, event.target.checked)}
                style={{
                  width: 16,
                  height: 16,
                  marginTop: 2,
                  accentColor: "#087d70",
                  cursor: disabled || item.disabled ? "not-allowed" : "pointer",
                }}
              />
              <span style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }}>
                <span style={{ display: "inline-flex", alignItems: "baseline", gap: 6, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 13.5, fontWeight: 700, color: "#173e2c" }}>{item.label}</span>
                  {item.code && (
                    <span style={{ fontSize: 11.5, color: "#7c9387", fontFamily: "ui-monospace, monospace" }}>
                      {item.code}
                    </span>
                  )}
                </span>
                {item.description && (
                  <span style={{ fontSize: 12, color: "#60776c" }}>{item.description}</span>
                )}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
};

export default CheckboxPermissionCard;
