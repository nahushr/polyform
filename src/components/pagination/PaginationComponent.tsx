import type { ChangeEvent } from "react";
import {
  AppBox,
  AppPagination,
  AppPaginationItem,
  AppTypography,
} from "../material-ui-component-wrappers";

import styles from "./PaginationComponent.module.scss";

export interface PaginationComponentProps {
  totalItems: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (event: ChangeEvent<unknown>, page: number) => void;
  itemLabel?: string;
  className?: string;
  "data-test-id"?: string;
}

/**
 * PaginationComponent
 * Displays pagination controls and item count information
 * Shows: "Showing 1-9 of 50 items" format
 */
export const PaginationComponent = ({
  totalItems,
  currentPage,
  pageSize,
  onPageChange,
  itemLabel = "items",
  className,
  "data-test-id": dataTestId,
}: PaginationComponentProps): JSX.Element | null => {
  // Don't render if there are no items or only one page
  if (totalItems === 0) {
    return null;
  }

  const totalPages = Math.ceil(totalItems / pageSize);

  // Don't render pagination if there's only one page
  if (totalPages <= 1) {
    return null;
  }

  // Calculate the range of items being displayed
  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);

  return (
    <AppBox
      className={`${styles["pagination-component"]}${className ? ` ${className}` : ""}`}
      data-test-id={dataTestId}
    >
      {/* Item count display */}
      <AppTypography
        variant="body2"
        color="text.secondary"
        className={styles["pagination-component__count"]}
        data-test-id={dataTestId ? `${dataTestId}-info` : undefined}
      >
        Showing {startItem} - {endItem} of {totalItems} {itemLabel}
      </AppTypography>

      {/* Pagination controls */}
      <AppPagination
        count={totalPages}
        page={currentPage}
        onChange={onPageChange}
        color="primary"
        shape="rounded"
        showFirstButton
        showLastButton
        className={styles["pagination-component__controls"]}
        data-test-id={dataTestId ? `${dataTestId}-controls` : undefined}
        renderItem={(item) => (
          <AppPaginationItem
            {...item}
            data-test-id={
              dataTestId
                ? item.type === "page"
                  ? `${dataTestId}-page-${item.page}`
                  : `${dataTestId}-${item.type}`
                : undefined
            }
          />
        )}
      />
    </AppBox>
  );
};

export default PaginationComponent;

