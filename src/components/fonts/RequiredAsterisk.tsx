import styles from "./RequiredAsterisk.module.scss";

/** Shared visual marker for required form labels. */
const RequiredAsterisk = (): JSX.Element => (
  <span aria-hidden="true" className={styles.requiredAsterisk}>
    *
  </span>
);

export default RequiredAsterisk;
