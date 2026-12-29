import {
  AppAutocomplete,
  AppBox,
  AppCheckbox,
  AppTextField,
} from "../material-ui-component-wrappers";

import type { FieldOption } from "../form/PolyForm";
import formStyles from "../../styles/FormInput.module.scss";
import styles from "./MultiSelectInput.module.scss";

export interface MultiSelectInputProps {
  className?: string;
  options: FieldOption[];
  value?: Array<string | number>;
  onChange: (value: Array<string | number>) => void;
  label?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  error?: boolean;
  helperText?: string;
  sortOptions?: boolean;
  /** Maximum pill tags visible on the single row before collapsing into "+N". */
  maxVisibleTags?: number;
}

/** Searchable single-row chip multi-select styled consistently with the form inputs. */
const MultiSelectInput = ({
  className,
  options,
  value = [],
  onChange,
  label,
  placeholder,
  required = false,
  disabled = false,
  error = false,
  helperText,
  sortOptions = false,
  maxVisibleTags = 2,
}: MultiSelectInputProps): JSX.Element => {
  const selectedOptions = options.filter((option) => value.includes(option.value));
  const availableOptions = sortOptions
    ? [...options].sort((left, right) => left.label.localeCompare(right.label))
    : options;

  return (
    <AppBox className={`${styles.root} ${className ?? ""}`.trim()}>
      <AppAutocomplete<FieldOption, true, false, false>
        className={styles.autocomplete}
        multiple
        disableCloseOnSelect
        options={availableOptions}
        value={selectedOptions}
        disabled={disabled}
        getOptionLabel={(option) => option.label}
        isOptionEqualToValue={(option, selected) =>
          option.value === selected.value
        }
        onChange={(_event, selected) =>
          onChange(selected.map((option) => option.value))
        }
        renderTags={(selected, getTagProps) => {
          const visible = selected.slice(0, maxVisibleTags);
          const extra = selected.length - visible.length;

          return (
            <div className={styles.tagsRow}>
              {visible.map((option, index) => {
                const { key, onDelete, ...tagProps } = getTagProps({ index });
                return (
                  <span key={key} {...tagProps} className={styles.tag}>
                    <span className={styles.tagLabel}>{option.label}</span>
                    {!disabled && (
                      <button
                        type="button"
                        className={styles.tagRemove}
                        aria-label={`Remove ${option.label}`}
                        onClick={(event) => {
                          event.stopPropagation();
                          onDelete(event);
                        }}
                      >
                        ×
                      </button>
                    )}
                  </span>
                );
              })}
              {extra > 0 && (
                <span
                  className={styles.moreBadge}
                  title={selected
                    .slice(maxVisibleTags)
                    .map((opt) => opt.label)
                    .join(", ")}
                >
                  +{extra}
                </span>
              )}
            </div>
          );
        }}
        renderOption={(props, option, { selected }) => {
          const { key, ...rest } = props;
          return (
            <li
              {...rest}
              key={key ?? option.value}
              className={`${props.className ?? ""} ${styles.option}`}
            >
              <AppCheckbox
                checked={selected}
                size="small"
                className={styles.checkbox}
              />
              <span className={styles.optionLabel}>{option.label}</span>
            </li>
          );
        }}
        ListboxProps={{ className: styles.listbox }}
        renderInput={(params) => (
          <AppTextField
            {...params}
            variant="outlined"
            label={label}
            required={required}
            error={error}
            placeholder={selectedOptions.length ? undefined : placeholder}
            helperText={helperText}
            InputLabelProps={{ shrink: true }}
            className={`${formStyles["filled-input"]} ${styles.input}`}
          />
        )}
      />
    </AppBox>
  );
};

export default MultiSelectInput;
