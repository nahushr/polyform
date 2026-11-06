import { forwardRef, useMemo, type CSSProperties } from "react";

import {
  AppAutocomplete,
  AppInputAdornment,
  AppTextField,
  type AutocompleteProps,
} from "../material-ui-component-wrappers";

import styles from "../../styles/FormInput.module.scss";

export interface AutocompleteInputProps extends Omit<
  AutocompleteProps<string | number, false, false, false>,
  "renderInput" | "options" | "variant" | "margin"
> {
  options: Array<{ value: string | number; label: string; color?: string }>;
  label?: string;
  variant?: "outlined" | "filled" | "standard";
  margin?: "none" | "dense" | "normal";
  error?: boolean;
  helperText?: string;
  required?: boolean;
  disabled?: boolean;
  sortOptions?: boolean;
  maxHeight?: number;
  placeholder?: string;
}

/**
 * Autocomplete Input component with search functionality
 * Provides searchable dropdown with fixed height
 */
const AutocompleteInput = forwardRef<HTMLDivElement, AutocompleteInputProps>(
  (
    {
      options,
      label,
      variant = "filled",
      margin = "none",
      fullWidth = true,

      error,
      helperText,
      required,
      disabled,
      sortOptions = true,
      maxHeight = 300,
      placeholder,
      value,
      onChange,
      ...props
    },
    ref,
  ) => {
    // Sort options alphabetically if sortOptions is true
    const sortedOptions = useMemo(() => {
      if (!sortOptions) return options;
      return [...options].sort((a, b) => {
        const labelA = a.label.toLowerCase();
        const labelB = b.label.toLowerCase();
        if (labelA < labelB) return -1;
        if (labelA > labelB) return 1;
        return 0;
      });
    }, [options, sortOptions]);

    // Convert options to string array for Autocomplete
    const optionLabels = sortedOptions.map((opt) => opt.label);

    // Find the label for the current value
    const currentLabel = useMemo(() => {
      if (value === undefined || value === null || value === "") return null;
      const option = sortedOptions.find((opt) => opt.value === value);
      return option?.label ?? null;
    }, [value, sortedOptions]);
    const selectedOption = useMemo(
      () => sortedOptions.find((option) => option.value === value),
      [sortedOptions, value],
    );

    return (
      <AppAutocomplete
        ref={ref}
        options={optionLabels}
        value={currentLabel}
        onChange={(_event, newValue, reason, details) => {
          if (onChange) {
            const selectedOption = sortedOptions.find(
              (opt) => opt.label === newValue,
            );
            if (selectedOption) {
              // Create a synthetic event to match the expected onChange signature
              const syntheticEvent = {
                target: { value: selectedOption.value },
              } as React.ChangeEvent<HTMLInputElement>;
              onChange(syntheticEvent, newValue, reason, details);
            } else if (newValue === null) {
              const syntheticEvent = {
                target: { value: "" },
              } as React.ChangeEvent<HTMLInputElement>;
              onChange(syntheticEvent, newValue, reason, details);
            }
          }
        }}
        renderOption={(optionProps, optionLabel) => {
          const option = sortedOptions.find((item) => item.label === optionLabel);
          return (
            <li
              {...optionProps}
              key={option ? String(option.value) : optionLabel}
              className={`${optionProps.className ?? ""} ${styles["autocomplete-input__option"]}`}
            >
              {option?.color && (
                <span
                  aria-hidden="true"
                  className={styles["autocomplete-input__option-color"]}
                  style={{ backgroundColor: option.color }}
                />
              )}
              <span>{optionLabel}</span>
            </li>
          );
        }}
        disabled={disabled}
        fullWidth={fullWidth}
        ListboxProps={{
          className: styles["autocomplete-input__listbox"],
          style: {
            "--autocomplete-max-height": `${maxHeight}px`,
          } as CSSProperties,
        }}
        renderInput={(params) => (
          <AppTextField
            {...params}
            label={label}
            variant={variant}
            margin={margin}
            required={required}
            error={error}
            helperText={helperText}
            placeholder={placeholder}
            className={variant === "outlined" ? styles["outlined-input"] : styles["filled-input"]}
            InputLabelProps={{
              shrink: true,
            }}
            InputProps={{
              ...params.InputProps,
              disableUnderline: true,
              startAdornment: selectedOption?.color ? (
                <>
                  <AppInputAdornment
                    position="start"
                    className={styles["autocomplete-input__selected-color-adornment"]}
                  >
                    <span
                      aria-hidden="true"
                      className={styles["autocomplete-input__selected-color"]}
                      style={{ backgroundColor: selectedOption.color }}
                    />
                  </AppInputAdornment>
                  {params.InputProps.startAdornment}
                </>
              ) : params.InputProps.startAdornment,
            }}
          />
        )}
        {...props}
      />
    );
  },
);

AutocompleteInput.displayName = "AutocompleteInput";

export default AutocompleteInput;
