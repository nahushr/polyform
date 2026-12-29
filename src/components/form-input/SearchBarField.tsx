import { type KeyboardEvent } from "react";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";

export interface SearchBarFieldProps {
  value: string;
  onChange: (value: string) => void;
  onSearch?: (value: string) => void;
  placeholder?: string;
  buttonLabel?: string;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}

/**
 * Wide catalog search bar with leading magnifying glass and solid emerald
 * Search button on the right (matching OpsCards Product Catalog Search).
 */
const SearchBarField = ({
  value,
  onChange,
  onSearch,
  placeholder = "Search by product name, brand, or SKU... (press Enter or click Search)",
  buttonLabel = "Search",
  disabled = false,
  loading = false,
  className,
}: Readonly<SearchBarFieldProps>): JSX.Element => {
  const triggerSearch = (): void => {
    if (!disabled && !loading) onSearch?.(value);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    if (event.key === "Enter") {
      event.preventDefault();
      triggerSearch();
    }
  };

  return (
    <div
      className={className}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        width: "100%",
        minHeight: 48,
        padding: "5px 6px 5px 14px",
        borderRadius: 12,
        border: "1px solid #d5e5d9",
        background: "#ffffff",
        boxSizing: "border-box",
      }}
    >
      <SearchRoundedIcon sx={{ fontSize: 20, color: "#6c8277", flexShrink: 0 }} />
      <input
        type="search"
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        aria-label={placeholder}
        style={{
          flex: "1 1 auto",
          minWidth: 0,
          border: "none",
          outline: "none",
          background: "transparent",
          fontSize: 13.5,
          color: "#173e2c",
        }}
      />
      <button
        type="button"
        disabled={disabled || loading}
        onClick={triggerSearch}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          height: 36,
          padding: "0 16px",
          borderRadius: 8,
          border: "none",
          background: "#134e3e",
          color: "#ffffff",
          fontSize: 13,
          fontWeight: 600,
          cursor: disabled || loading ? "not-allowed" : "pointer",
          opacity: disabled || loading ? 0.6 : 1,
          whiteSpace: "nowrap",
          flexShrink: 0,
        }}
      >
        <SearchRoundedIcon sx={{ fontSize: 16 }} />
        {loading ? "Searching…" : buttonLabel}
      </button>
    </div>
  );
};

export default SearchBarField;
