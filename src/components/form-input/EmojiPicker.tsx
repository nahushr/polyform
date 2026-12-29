import { useMemo, useState } from "react";
import { EMOJI_GROUPS, searchEmojis, type EmojiItem } from "../../data/emoji";

export interface EmojiPickerProps {
  /** Currently selected emoji character. */
  value?: string;
  /** Called when the user selects an emoji. */
  onChange: (emoji: string, item: EmojiItem) => void;
  /** Optional label rendered above the picker. */
  label?: string;
  /** Search input placeholder. */
  placeholder?: string;
  /** Maximum height of the scrollable emoji grid. */
  maxHeight?: number | string;
  disabled?: boolean;
  className?: string;
}

/**
 * Standalone searchable Emoji Picker backed by PolyForm's local
 * Unicode emoji dataset (3,964 emojis, zero external dependency).
 */
const EmojiPicker = ({
  value = "",
  onChange,
  label,
  placeholder = "Search emojis by name or keyword...",
  maxHeight = 260,
  disabled = false,
  className,
}: Readonly<EmojiPickerProps>): JSX.Element => {
  const [activeGroup, setActiveGroup] = useState(EMOJI_GROUPS[0].name);
  const [query, setQuery] = useState("");

  const activeGroupData =
    EMOJI_GROUPS.find((group) => group.name === activeGroup) ?? EMOJI_GROUPS[0];

  const filteredEmojis = useMemo(
    () => (query.trim() ? searchEmojis(query) : activeGroupData.items),
    [activeGroupData, query],
  );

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
      {(label || value) && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
          {label ? (
            <span style={{ fontSize: 13.5, fontWeight: 600, color: "#173e2c" }}>{label}</span>
          ) : (
            <span />
          )}
          {value && (
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "3px 10px",
                borderRadius: 999,
                background: "#eef8f3",
                border: "1px solid #c6e2d5",
                color: "#087d70",
                fontSize: 12.5,
                fontWeight: 600,
              }}
            >
              <span>Selected:</span>
              <span style={{ fontSize: 16, lineHeight: 1 }}>{value}</span>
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
        aria-label={label ?? "Search emojis"}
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
        aria-label="Emoji categories"
        style={{
          display: "flex",
          gap: 4,
          overflowX: "auto",
          paddingBottom: 8,
          borderBottom: "1px solid #e6efe8",
        }}
      >
        {EMOJI_GROUPS.map((group) => {
          const selected = !query.trim() && group.name === activeGroup;
          return (
            <button
              key={group.name}
              type="button"
              role="tab"
              aria-selected={selected}
              title={group.name}
              onClick={() => {
                setActiveGroup(group.name);
                setQuery("");
              }}
              style={{
                flex: "0 0 38px",
                width: 38,
                height: 38,
                borderRadius: 8,
                border: selected ? "1px solid #087d70" : "1px solid transparent",
                background: selected ? "#eef8f3" : "transparent",
                fontSize: 19,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {group.icon}
            </button>
          );
        })}
      </div>

      <div style={{ fontSize: 11.5, fontWeight: 700, color: "#557063", textTransform: "uppercase", letterSpacing: "0.04em" }}>
        {query.trim()
          ? `Search results · ${filteredEmojis.length}`
          : `${activeGroupData.name} · ${filteredEmojis.length}`}
      </div>

      <fieldset
        aria-label={query.trim() ? "Emoji search results" : activeGroupData.name}
        style={{
          border: 0,
          margin: 0,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(38px, 1fr))",
          gap: 4,
          maxHeight: typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight,
          overflowY: "auto",
          padding: 2,
          alignContent: "start",
        }}
      >
        {filteredEmojis.map((item) => {
          const isSelected = value === item.emoji;
          return (
            <button
              key={item.codepoints}
              type="button"
              title={item.short_name}
              aria-label={`Select ${item.short_name}`}
              aria-pressed={isSelected}
              onClick={() => onChange(item.emoji, item)}
              style={{
                height: 38,
                borderRadius: 8,
                border: isSelected ? "1px solid #087d70" : "1px solid transparent",
                background: isSelected ? "#eef8f3" : "transparent",
                fontSize: 22,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {item.emoji}
            </button>
          );
        })}
        {filteredEmojis.length === 0 && (
          <div style={{ gridColumn: "1 / -1", padding: "24px 0", textAlign: "center", color: "#6c8277", fontSize: 13 }}>
            No emojis found.
          </div>
        )}
      </fieldset>
    </div>
  );
};

export default EmojiPicker;
