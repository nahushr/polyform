import { useState } from "react";

import { AppButton } from "../material-ui-component-wrappers";
import { AutoAwesome } from "../material-ui-component-wrappers/icons";
import styles from "./PolyFormTestFillButton.module.scss";

export interface PolyFormTestFillButtonProps {
  /** Add a class for application-specific button styling. */
  className?: string;
  /** Run the caller's form-specific fill routine. Sample values stay in the caller's project. */
  onFill: () => void | string | Promise<void | string>;
}

/** Button shell for a caller-owned form fill routine. */
const PolyFormTestFillButton = ({
  className,
  onFill,
}: PolyFormTestFillButtonProps): JSX.Element => {
  const [filling, setFilling] = useState(false);
  const [status, setStatus] = useState("");

  const handleFill = async (): Promise<void> => {
    if (filling) return;
    setFilling(true);
    setStatus("");

    try {
      const message = await onFill();
      setStatus(typeof message === "string" ? message : "Test data filled.");
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : "Unable to fill this form.",
      );
    } finally {
      setFilling(false);
    }
  };

  return (
    <span className={styles.root}>
      <AppButton
        type="button"
        variant="outlined"
        disabled={filling}
        aria-busy={filling}
        data-test-id="polyform-fill-test-data"
        startIcon={<AutoAwesome />}
        className={[styles.button, className].filter(Boolean).join(" ")}
        onClick={() => void handleFill()}
      >
        {filling ? "Filling…" : "Fill test data"}
      </AppButton>
      <span className={styles.status} role="status" aria-live="polite">
        {status}
      </span>
    </span>
  );
};

export default PolyFormTestFillButton;
