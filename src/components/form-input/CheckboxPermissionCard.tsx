import {
  AppCheckbox,
  AppFormControlLabel,
  AppFormGroup,
} from "../material-ui-component-wrappers";
import styles from "./CheckboxPermissionCard.module.scss";

export interface CheckboxPermissionItem {
  id: string;
  label: string;
  disabled?: boolean;
}

export interface CheckboxPermissionCardProps {
  items: readonly CheckboxPermissionItem[];
  selectedIds: readonly string[];
  onChange: (nextSelectedIds: string[]) => void;
  disabled?: boolean;
  className?: string;
}

/** Renders a simple list of independently selectable checkboxes. */
const CheckboxPermissionCard = ({
  items,
  selectedIds,
  onChange,
  disabled = false,
  className,
}: Readonly<CheckboxPermissionCardProps>): JSX.Element => {
  const selected = new Set(selectedIds);

  const toggle = (id: string, checked: boolean): void => {
    const next = new Set(selected);
    if (checked) next.add(id);
    else next.delete(id);
    onChange([...next]);
  };

  return (
    <fieldset className={[styles.root, className].filter(Boolean).join(" ")}>
      <legend className={styles.visuallyHidden}>Permissions</legend>
      <AppFormGroup>
        {items.map((item) => (
          <AppFormControlLabel
            key={item.id}
            className={styles.option}
            label={item.label}
            disabled={disabled || item.disabled}
            control={
              <AppCheckbox
                checked={selected.has(item.id)}
                disabled={disabled || item.disabled}
                color="success"
                onChange={(event) => toggle(item.id, event.target.checked)}
              />
            }
          />
        ))}
      </AppFormGroup>
    </fieldset>
  );
};

export default CheckboxPermissionCard;
