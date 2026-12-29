import styles from "./GroupedChoiceListInput.module.scss";

export interface GroupedChoiceListOption {
  value: string;
  label: string;
}

export interface GroupedChoiceListGroup {
  label: string;
  options: GroupedChoiceListOption[];
}

export interface GroupedChoiceListInputProps {
  groups: GroupedChoiceListGroup[];
  value: string;
  onChange: (value: string) => void;
  ariaLabel: string;
  disabled?: boolean;
  dataTestIdPrefix?: string;
  className?: string;
}

/** Accessible grouped single-choice list for choosing one item from a library. */
export default function GroupedChoiceListInput({
  groups,
  value,
  onChange,
  ariaLabel,
  disabled = false,
  dataTestIdPrefix,
  className,
}: Readonly<GroupedChoiceListInputProps>): JSX.Element {
  return (
    <nav aria-label={ariaLabel} className={[styles.root, className].filter(Boolean).join(" ")}>
      {groups.map((group) => (
        <section className={styles.group} key={group.label}>
          <h3 className={styles.groupLabel}>{group.label}</h3>
          <div className={styles.options}>
            {group.options.map((option) => {
              const selected = option.value === value;
              return (
                <button
                  aria-current={selected ? "page" : undefined}
                  aria-pressed={selected}
                  className={`${styles.option} ${selected ? styles.selected : ""}`}
                  data-test-id={dataTestIdPrefix ? `${dataTestIdPrefix}-${option.value}` : undefined}
                  disabled={disabled}
                  key={option.value}
                  onClick={() => onChange(option.value)}
                  type="button"
                >
                  <span>{option.label}</span>
                  <span className={styles.indicator} aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </nav>
  );
}
