import { useState, useEffect, forwardRef, type KeyboardEvent, type ChangeEvent } from "react";
import styles from "./NumberStepperInput.module.scss";

export interface NumberStepperInputProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  size?: "normal" | "compact" | "mini";
  maxActionLabel?: string;
  onMaxClick?: () => void;
  ariaLabel?: string;
  decrementAriaLabel?: string;
  incrementAriaLabel?: string;
  className?: string;
}

/**
 * PolyForm NumberStepperInput: numeric stepper with increment/decrement buttons, direct numeric editing, and optional Max action.
 */
export const NumberStepperInput = forwardRef<HTMLDivElement, NumberStepperInputProps>(
  (
    {
      value,
      onChange,
      min = 1,
      max,
      step = 1,
      disabled = false,
      size = "normal",
      maxActionLabel,
      onMaxClick,
      ariaLabel = "Quantity",
      decrementAriaLabel = "Decrease value",
      incrementAriaLabel = "Increase value",
      className,
    },
    ref,
  ) => {
    const [draft, setDraft] = useState<string>(() => String(value ?? min));

    useEffect(() => {
      setDraft(String(value ?? min));
    }, [value, min]);

    const clamp = (val: number): number => {
      let constrained = val;
      if (min != null) constrained = Math.max(min, constrained);
      if (max != null) constrained = Math.min(max, constrained);
      return constrained;
    };

    const handleStep = (delta: number): void => {
      if (disabled) return;
      const next = clamp((value ?? min) + delta);
      onChange(next);
      setDraft(String(next));
    };

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>): void => {
      const raw = e.target.value;
      setDraft(raw);
      const parsed = Number.parseInt(raw, 10);
      if (!Number.isNaN(parsed)) {
        onChange(clamp(parsed));
      }
    };

    const handleBlur = (): void => {
      const parsed = Number.parseInt(draft, 10);
      const safe = Number.isNaN(parsed) ? (min ?? 1) : clamp(parsed);
      setDraft(String(safe));
      onChange(safe);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>): void => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        handleStep(step);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        handleStep(-step);
      }
    };

    const isMinReached = min != null && value <= min;
    const isMaxReached = max != null && value >= max;
    const controlClassName = [
      styles["stepper-control"],
      styles["stepper-control--" + size],
      disabled ? styles["is-disabled"] : "",
    ].filter(Boolean).join(" ");

    return (
      <div ref={ref} className={`${styles["stepper-root"]} ${className ?? ""}`.trim()}>
        <div className={controlClassName}>
          <button
            type="button"
            className={styles["stepper-btn"]}
            disabled={disabled || isMinReached}
            onClick={() => handleStep(-step)}
            aria-label={decrementAriaLabel}
          >
            −
          </button>
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={draft}
            disabled={disabled}
            onChange={handleInputChange}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            aria-label={ariaLabel}
            className={styles["stepper-input"]}
          />
          <button
            type="button"
            className={styles["stepper-btn"]}
            disabled={disabled || isMaxReached}
            onClick={() => handleStep(step)}
            aria-label={incrementAriaLabel}
          >
            +
          </button>
        </div>

        {maxActionLabel && max != null && (
          <button
            type="button"
            className={styles["stepper-max-btn"]}
            disabled={disabled || isMaxReached}
            onClick={() => {
              onChange(max);
              setDraft(String(max));
              onMaxClick?.();
            }}
          >
            {maxActionLabel}
          </button>
        )}
      </div>
    );
  },
);

NumberStepperInput.displayName = "NumberStepperInput";

export default NumberStepperInput;
