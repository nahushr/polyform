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

function getKeyboardTargetIndex(key: string, index: number, length: number): number | undefined {
  if (key === "ArrowRight") return (index + 1) % length;
  if (key === "ArrowLeft") return (index - 1 + length) % length;
  if (key === "Home") return 0;
  if (key === "End") return length - 1;
  return undefined;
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
    const nextIndex = getKeyboardTargetIndex(event.key, index, options.length);
    if (nextIndex === undefined) return;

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
