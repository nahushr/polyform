export interface ToggleSwitchProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}

/**
 * Clean emerald toggle switch row with label and optional helper description.
 */
const ToggleSwitch = ({
  label,
  description,
  checked,
  onChange,
  disabled = false,
  className,
}: Readonly<ToggleSwitchProps>): JSX.Element => (
  <label
    className={className}
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 16,
      width: "100%",
      padding: "10px 14px",
      borderRadius: 10,
      border: "1px solid #e1eae4",
      background: "#ffffff",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.55 : 1,
      boxSizing: "border-box",
    }}
  >
    <span style={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }}>
      <span style={{ fontSize: 13.5, fontWeight: 600, color: "#173e2c" }}>{label}</span>
      {description && (
        <span style={{ fontSize: 12, color: "#60776c" }}>{description}</span>
      )}
    </span>
    <span
      role="switch"
      aria-checked={checked}
      aria-label={label}
      tabIndex={disabled ? -1 : 0}
      onClick={(event) => {
        event.preventDefault();
        if (!disabled) onChange(!checked);
      }}
      onKeyDown={(event) => {
        if (disabled) return;
        if (event.key === " " || event.key === "Enter") {
          event.preventDefault();
          onChange(!checked);
        }
      }}
      style={{
        position: "relative",
        flex: "0 0 42px",
        width: 42,
        height: 24,
        borderRadius: 999,
        background: checked ? "#087d70" : "#cbd5cf",
        transition: "background 150ms ease",
      }}
    >
      <span
        style={{
          position: "absolute",
          top: 3,
          left: checked ? 21 : 3,
          width: 18,
          height: 18,
          borderRadius: 999,
          background: "#ffffff",
          boxShadow: "0 1px 3px rgba(0,0,0,0.18)",
          transition: "left 150ms ease",
        }}
      />
    </span>
  </label>
);

export default ToggleSwitch;
