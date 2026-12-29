import { useRef, type KeyboardEvent } from "react";

import styles from "./SegmentedTabsInput.module.scss";

export interface SegmentedTabOption<Value extends string = string> {
  value: Value;
  label: string;
}

export interface SegmentedTabsInputProps<Value extends string = string> {
  options: readonly SegmentedTabOption<Value>[];
  value: Value;
  onChange: (value: Value) => void;
  ariaLabel: string;
  disabled?: boolean;
  idPrefix?: string;
  dataTestIdPrefix?: string;
  className?: string;
}

/** Compact, accessible single-select tabs for switching a displayed panel. */
export default function SegmentedTabsInput<Value extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  disabled = false,
  idPrefix,
  dataTestIdPrefix,
  className,
}: Readonly<SegmentedTabsInputProps<Value>>): JSX.Element | null {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  if (options.length === 0) return null;

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ): void => {
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % options.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + options.length) % options.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = options.length - 1;
    else return;

    event.preventDefault();
    const nextOption = options[nextIndex];
    if (!nextOption) return;
    onChange(nextOption.value);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <div
      aria-label={ariaLabel}
      className={[styles.root, className].filter(Boolean).join(" ")}
      role="tablist"
    >
      {options.map((option, index) => {
        const selected = option.value === value;
        return (
          <button
            aria-selected={selected}
            className={[styles.tab, selected && styles.selected].filter(Boolean).join(" ")}
            data-test-id={dataTestIdPrefix ? `${dataTestIdPrefix}-${option.value}` : undefined}
            disabled={disabled}
            id={idPrefix ? `${idPrefix}-tab-${option.value}` : undefined}
            aria-controls={idPrefix ? `${idPrefix}-panel` : undefined}
            key={option.value}
            onClick={() => onChange(option.value)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            ref={(element) => { tabRefs.current[index] = element; }}
            role="tab"
            tabIndex={selected ? 0 : -1}
            type="button"
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
