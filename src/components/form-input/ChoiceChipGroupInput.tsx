import type { CSSProperties } from "react";

import { AppBox, AppFormHelperText } from "../material-ui-component-wrappers";

import styles from "../../styles/FormInput.module.scss";

export interface ChoiceChipOption {
  value: string | number;
  label: string;
  backgroundColor?: string;
  textColor?: string;
  swatchColor?: string;
}

export interface ChoiceChipGroupInputProps {
  options: ChoiceChipOption[];
  value: string | number | null | undefined;
  onChange: (value: string | number) => void;
  ariaLabel: string;
  disabled?: boolean;
  error?: string;
  dataTestIdPrefix?: string;
}

/** Single-choice, color-aware chip group for compact categorical inputs. */
const ChoiceChipGroupInput = ({
  options,
  value,
  onChange,
  ariaLabel,
  disabled = false,
  error,
  dataTestIdPrefix,
}: ChoiceChipGroupInputProps): JSX.Element => (
  <AppBox>
    <AppBox
      className={styles["choice-chip-group"]}
      role="radiogroup"
      aria-label={ariaLabel}
      aria-invalid={Boolean(error)}
    >
      {options.map((option) => {
        const selected = value === option.value;
        const colorStyle = {
          "--choice-chip-background": option.backgroundColor ?? "var(--app-input, #f1f3f6)",
          "--choice-chip-foreground": option.textColor ?? "var(--app-text, #334155)",
          "--choice-chip-swatch": option.swatchColor ?? option.textColor ?? "var(--app-text-muted, #64748b)",
        } as CSSProperties;

        return (
          <AppBox
            key={option.value}
            component="button"
            type="button"
            role="radio"
            aria-checked={selected}
            disabled={disabled}
            data-test-id={dataTestIdPrefix ? `${dataTestIdPrefix}-${option.value}` : undefined}
            onClick={() => onChange(option.value)}
            className={`${styles["choice-chip-group__option"]} ${selected ? styles["choice-chip-group__option--selected"] : ""}`}
            style={colorStyle}
          >
            <span className={styles["choice-chip-group__swatch"]} aria-hidden="true" />
            <span>{option.label}</span>
            {selected && <span className={styles["choice-chip-group__selected"]}>Selected</span>}
          </AppBox>
        );
      })}
    </AppBox>
    {error && <AppFormHelperText error>{error}</AppFormHelperText>}
  </AppBox>
);

export default ChoiceChipGroupInput;
