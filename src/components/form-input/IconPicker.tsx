import { useMemo, useState } from "react";
import iconsData from "../../data/icons.json";

export interface PolyFormIconEntry {
  name: string;
  variant: string;
  category: string;
  viewBox: string;
  svg: string;
}

const ALL_ICONS = iconsData as PolyFormIconEntry[];
const ICON_CATEGORIES = [
  "All",
  ...Array.from(new Set(ALL_ICONS.map((icon) => icon.category))).sort((left, right) =>
    left.localeCompare(right),
  ),
];

export interface IconPickerProps {
  /** Currently selected icon name (e.g. "ShoppingCartOutlined"). */
  value?: string;
  /** Called with the selected icon name and full SVG metadata entry. */
  onChange: (name: string, icon: PolyFormIconEntry) => void;
  /** Optional label rendered above the picker. */
  label?: string;
  /** Search input placeholder. */
  placeholder?: string;
  /** Maximum height of the scrollable icon grid. */
  maxHeight?: number | string;
  disabled?: boolean;
  className?: string;
}

/**
 * Standalone searchable inline-SVG Icon Picker backed by PolyForm's local
 * `icons.json` dataset (260 icons, zero @mui/icons-material dependency).
 */
const IconPicker = ({
  value = "",
  onChange,
  label,
  placeholder = "Search 260 icons by name or category...",
  maxHeight = 280,
  disabled = false,
  className,
}: Readonly<IconPickerProps>): JSX.Element => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");

  const selectedIcon = useMemo(
    () => ALL_ICONS.find((icon) => icon.name === value),
    [value],
  );

  const filteredIcons = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_ICONS.filter((icon) => {
      if (activeCategory !== "All" && icon.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        icon.name.toLowerCase().includes(q) ||
        icon.category.toLowerCase().includes(q) ||
        icon.variant.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, query]);

  return (
    <div
      className={className}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 10,
        width: "100%",
        padding: 14,
        borderRadius: 12,
        border: "1px solid #d5e5d9",
        background: "#ffffff",
        opacity: disabled ? 0.6 : 1,
        pointerEvents: disabled ? "none" : "auto",
        boxSizing: "border-box",
      }}
    >
      {(label || selectedIcon) && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
          {label ? (
            <span style={{ fontSize: 13.5, fontWeight: 600, color: "#173e2c" }}>{label}</span>
          ) : (
            <span />
          )}
          {selectedIcon && (
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "4px 10px",
                borderRadius: 999,
                background: "#eef8f3",
                border: "1px solid #c6e2d5",
                color: "#087d70",
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              <span
                style={{ display: "inline-flex", width: 16, height: 16 }}
                dangerouslySetInnerHTML={{ __html: selectedIcon.svg }}
              />
              <span>{selectedIcon.name}</span>
            </span>
          )}
        </div>
      )}

      <input
        type="search"
        value={query}
        disabled={disabled}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={placeholder}
        aria-label={label ?? "Search icons"}
        style={{
          width: "100%",
          height: 38,
          padding: "0 12px",
          borderRadius: 8,
          border: "1px solid #d5e5d9",
          background: "#f9fcfa",
          color: "#173e2c",
          fontSize: 13,
          outline: "none",
          boxSizing: "border-box",
        }}
      />

      <div
        role="tablist"
        aria-label="Icon categories"
        style={{
          display: "flex",
          gap: 6,
          overflowX: "auto",
          paddingBottom: 6,
          borderBottom: "1px solid #e6efe8",
        }}
      >
        {ICON_CATEGORIES.map((category) => {
          const isSelected = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveCategory(category)}
              style={{
                flex: "0 0 auto",
                padding: "5px 10px",
                borderRadius: 999,
                border: isSelected ? "1px solid #087d70" : "1px solid #d5e5d9",
                background: isSelected ? "#087d70" : "#f7fbf8",
                color: isSelected ? "#ffffff" : "#2e463b",
                fontSize: 12,
                fontWeight: 600,
                whiteSpace: "nowrap",
                cursor: "pointer",
              }}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div style={{ fontSize: 11.5, fontWeight: 700, color: "#557063", textTransform: "uppercase", letterSpacing: "0.04em" }}>
        {activeCategory} · {filteredIcons.length} {filteredIcons.length === 1 ? "icon" : "icons"}
      </div>

      <fieldset
        aria-label="Icons"
        style={{
          border: 0,
          margin: 0,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(44px, 1fr))",
          gap: 6,
          maxHeight: typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight,
          overflowY: "auto",
          padding: 2,
          alignContent: "start",
        }}
      >
        {filteredIcons.map((icon) => {
          const isSelected = value === icon.name;
          return (
            <button
              key={icon.name}
              type="button"
              title={`${icon.name} (${icon.category})`}
              aria-label={`Select ${icon.name}`}
              aria-pressed={isSelected}
              onClick={() => onChange(icon.name, icon)}
              style={{
                height: 44,
                borderRadius: 8,
                border: isSelected ? "1.5px solid #087d70" : "1px solid #e6efe8",
                background: isSelected ? "#eef8f3" : "#f9fcfa",
                color: isSelected ? "#087d70" : "#2e463b",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{ display: "inline-flex", width: 22, height: 22 }}
                dangerouslySetInnerHTML={{ __html: icon.svg }}
              />
            </button>
          );
        })}
        {filteredIcons.length === 0 && (
          <div style={{ gridColumn: "1 / -1", padding: "24px 0", textAlign: "center", color: "#6c8277", fontSize: 13 }}>
            No icons found.
          </div>
        )}
      </fieldset>
    </div>
  );
};

export default IconPicker;
