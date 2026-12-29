import type { CSSProperties } from "react";
import { CheckboxInput } from "./CheckboxInput";
import styles from "./CardCheckboxGroup.module.scss";

export interface CardCheckboxOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface CardCheckboxGroupProps {
  title?: string;
  accentColor?: string;
  options: readonly CardCheckboxOption[];
  selectedValues: readonly string[];
  onChange: (nextValues: string[]) => void;
  showSelectAll?: boolean;
  showClear?: boolean;
  showCount?: boolean;
  selectAllLabel?: string;
  clearLabel?: string;
  selectedCountLabel?: (count: number) => string;
  minCardWidth?: number;
  disabled?: boolean;
  className?: string;
  style?: CSSProperties;
}

/** Responsive grid of selectable checkbox cards with optional header, count, and Select all / Clear actions. */
export const CardCheckboxGroup = ({
  title,
  accentColor,
  options,
  selectedValues,
  onChange,
  showSelectAll = true,
  showClear = true,
  showCount = true,
  selectAllLabel = "Select all",
  clearLabel = "Clear",
  selectedCountLabel = (count) => `(${count} selected)`,
  minCardWidth = 210,
  disabled = false,
  className,
  style,
}: Readonly<CardCheckboxGroupProps>): JSX.Element => {
  const selectedSet = new Set(selectedValues);
  const optionValues = options.map((opt) => opt.value);
  const optionValueSet = new Set(optionValues);
  const enabledCount = options.filter((opt) => selectedSet.has(opt.value)).length;
  const hasHeader = Boolean(title) || showCount || showSelectAll || showClear;

  const handleToggle = (value: string): void => {
    const next = new Set(selectedSet);
    if (next.has(value)) next.delete(value);
    else next.add(value);
    onChange([...next]);
  };

  const handleSelectAll = (): void => {
    const next = new Set(selectedSet);
    options.forEach((opt) => {
      if (!opt.disabled) next.add(opt.value);
    });
    onChange([...next]);
  };

  const handleClear = (): void => {
    onChange(selectedValues.filter((val) => !optionValueSet.has(val)));
  };

  const selectableCount = options.filter((opt) => !opt.disabled).length;
  const allSelected = selectableCount > 0 && enabledCount >= selectableCount;
  const gridStyle = {
    "--card-checkbox-min-width": `${minCardWidth}px`,
  } as CSSProperties;

  return (
    <div
      className={[styles.root, className].filter(Boolean).join(" ")}
      style={style}
    >
      {hasHeader && (
        <div className={styles.header}>
          <div className={styles.titleGroup}>
            {accentColor && (
              <span
                className={styles.accentDot}
                style={{ background: accentColor }}
                aria-hidden="true"
              />
            )}
            {title && <span className={styles.title}>{title}</span>}
            {showCount && (
              <span className={styles.count}>
                {selectedCountLabel(enabledCount)}
              </span>
            )}
          </div>
          {(showSelectAll || showClear) && (
            <div className={styles.actions}>
              {showSelectAll && (
                <button
                  type="button"
                  disabled={disabled || allSelected}
                  onClick={handleSelectAll}
                  className={[styles.actionButton, styles.selectAll].join(" ")}
                >
                  {selectAllLabel}
                </button>
              )}
              {showClear && (
                <button
                  type="button"
                  disabled={disabled || enabledCount === 0}
                  onClick={handleClear}
                  className={[styles.actionButton, styles.clear].join(" ")}
                >
                  {clearLabel}
                </button>
              )}
            </div>
          )}
        </div>
      )}

      <div className={styles.grid} style={gridStyle}>
        {options.map((option) => {
          const checked = selectedSet.has(option.value);
          const itemDisabled = disabled || Boolean(option.disabled);
          return (
            <label
              key={option.value}
              className={[
                styles.card,
                checked ? styles.cardChecked : "",
                itemDisabled ? styles.cardDisabled : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <CheckboxInput
                size="small"
                checked={checked}
                disabled={itemDisabled}
                ariaLabel={option.label}
                onChange={() => handleToggle(option.value)}
              />
              <span className={styles.labelText}>
                <span
                  className={[
                    styles.label,
                    checked ? styles.labelChecked : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  title={option.label}
                >
                  {option.label}
                </span>
                {option.description && (
                  <span className={styles.description} title={option.description}>
                    {option.description}
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
};

export default CardCheckboxGroup;
