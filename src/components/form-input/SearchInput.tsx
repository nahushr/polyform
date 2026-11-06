import { useCallback } from "react";
import type { KeyboardEvent } from "react";

import { AppInputAdornment } from "../material-ui-component-wrappers";
import { Search as SearchIcon } from "../material-ui-component-wrappers/icons";
import IconButton from "@/components/buttons/IconButton";
import TextFieldInput from "./TextFieldInput";
import styles from "./SearchInput.module.scss";

export interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: () => void;
  placeholder?: string;
  isLoading?: boolean;
  disabled?: boolean;
  minCharacters?: number;
  inputAriaLabel?: string;
  searchButtonLabel?: string;
  testId?: string;
  className?: string;
}

/** Controlled search field with an integrated teal icon action. */
const SearchInput = ({
  value,
  onChange,
  onSearch,
  placeholder = "Search...",
  isLoading = false,
  disabled = false,
  minCharacters = 1,
  inputAriaLabel = "Search",
  searchButtonLabel = "Search",
  testId = "polyform-search-input",
  className,
}: SearchInputProps): JSX.Element => {
  const canSearch = value.trim().length >= minCharacters;
  const searchDisabled = disabled || isLoading || !canSearch;

  const handleKeyDown = useCallback((event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    if (!searchDisabled) onSearch();
  }, [onSearch, searchDisabled]);

  return (
    <TextFieldInput
      fullWidth
      variant="outlined"
      value={value}
      placeholder={placeholder}
      onChange={(event) => onChange(event.target.value)}
      onKeyDown={handleKeyDown}
      className={`${styles.field} ${className ?? ""}`.trim()}
      inputProps={{
        "aria-label": inputAriaLabel,
        "data-test-id": `${testId}-input`,
      }}
      InputProps={{
        startAdornment: (
          <AppInputAdornment position="start" className={styles.searchAdornment}>
            <SearchIcon fontSize="small" aria-hidden="true" />
          </AppInputAdornment>
        ),
        endAdornment: (
          <AppInputAdornment position="end" className={styles.actionAdornment}>
            <IconButton
              className={styles.searchButton}
              aria-label={searchButtonLabel}
              title={searchButtonLabel}
              data-test-id={`${testId}-submit`}
              onClick={onSearch}
              disabled={searchDisabled}
              size="small"
            >
              <SearchIcon fontSize="small" aria-hidden="true" />
            </IconButton>
          </AppInputAdornment>
        ),
      }}
    />
  );
};

export default SearchInput;
