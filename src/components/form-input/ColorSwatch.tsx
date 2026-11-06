import type { CSSProperties } from "react";

import styles from "../../styles/FormInput.module.scss";

export interface ColorSwatchProps {
  color: string;
  label?: string;
  size?: "small" | "medium";
}

/** Non-interactive color indicator for read-only form values. */
const ColorSwatch = ({
  color,
  label,
  size = "medium",
}: ColorSwatchProps): JSX.Element => (
  <span
    aria-label={label}
    aria-hidden={label ? undefined : true}
    className={`${styles["color-swatch"]} ${size === "small" ? styles["color-swatch--small"] : ""}`}
    style={{ "--polyform-color-swatch": color } as CSSProperties}
  />
);

export default ColorSwatch;
