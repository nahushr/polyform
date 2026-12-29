import React from "react";
import CircularProgress from "@mui/material/CircularProgress";
import Tooltip from "@mui/material/Tooltip";
import { AppFab } from "../admin-ui/mui";
import { Science as ScienceIcon } from "../admin-ui/icons";

import styles from "./FloatingTestDataFab.module.scss";

export interface FloatingTestDataFabProps {
  className?: string;
  loading: boolean;
  onClick: () => void | Promise<void>;
  title?: string;
  dataTestId?: string;
  ariaLabel?: string;
}

/**
 * Reusable Floating Action Button for Test Data Generation
 */
export const FloatingTestDataFab: React.FC<FloatingTestDataFabProps> = ({
  className,
  loading,
  onClick,
  title = "Fill Test Data",
  dataTestId = "fill-test-data-btn",
  ariaLabel = "Fill Test Data",
}) => {
  const handleClick = (): void => {
    void onClick();
  };

  return (
    <Tooltip title={title} placement="left">
      <AppFab
        color="primary"
        aria-label={ariaLabel}
        data-test-id={dataTestId}
        onClick={handleClick}
        disabled={loading}
        className={`${styles["floating-test-data-fab"]} ${className ?? ""}`.trim()}
      >
        {loading ? (
          <CircularProgress size={24} color="inherit" />
        ) : (
          <ScienceIcon />
        )}
      </AppFab>
    </Tooltip>
  );
};

export default FloatingTestDataFab;

