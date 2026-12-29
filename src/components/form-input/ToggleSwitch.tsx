import {
  AppFormControlLabel,
  AppSwitch,
} from "../material-ui-component-wrappers";
import styles from "./ToggleSwitch.module.scss";

export interface ToggleSwitchProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}

/** A single labeled switch using PolyForm's shared control styling. */
const ToggleSwitch = ({
  label,
  checked,
  onChange,
  disabled = false,
  className,
}: Readonly<ToggleSwitchProps>): JSX.Element => (
  <AppFormControlLabel
    className={[styles.root, className].filter(Boolean).join(" ")}
    label={label}
    disabled={disabled}
    control={
      <AppSwitch
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        disabled={disabled}
        color="success"
      />
    }
  />
);

export default ToggleSwitch;
