import ToggleSwitch from "./ToggleSwitch";
import styles from "./ToggleGroupList.module.scss";

export interface ToggleGroupItem {
  id: string;
  label: string;
  disabled?: boolean;
}

export interface ToggleGroupListProps {
  items: readonly ToggleGroupItem[];
  values: Record<string, boolean>;
  onChange: (nextValues: Record<string, boolean>) => void;
  disabled?: boolean;
  className?: string;
}

/** Renders a simple list of independently controlled switches. */
const ToggleGroupList = ({
  items,
  values,
  onChange,
  disabled = false,
  className,
}: Readonly<ToggleGroupListProps>): JSX.Element => (
  <fieldset
    className={[styles.root, className].filter(Boolean).join(" ")}
    aria-label="Toggle options"
  >
    <legend className={styles.visuallyHidden}>Toggle options</legend>
    {items.map((item) => (
      <ToggleSwitch
        key={item.id}
        label={item.label}
        checked={Boolean(values[item.id])}
        disabled={disabled || item.disabled}
        onChange={(checked) => onChange({ ...values, [item.id]: checked })}
      />
    ))}
  </fieldset>
);

export default ToggleGroupList;
