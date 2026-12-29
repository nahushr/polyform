import type { ChangeEvent } from "react";
import CheckIcon from "@mui/icons-material/Check";
import { MenuItem, Select, useMediaQuery } from "@mui/material";
import {
  AppBox,
  AppPagination,
  AppPaginationItem,
  AppTypography,
} from "../material-ui-component-wrappers";

import styles from "./PaginationComponent.module.scss";

export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100, 500] as const;

export interface PaginationComponentProps {
  totalItems: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (event: ChangeEvent<unknown>, page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  pageSizeOptions?: readonly number[];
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
  onPageSizeChange,
  pageSizeOptions = PAGE_SIZE_OPTIONS,
  itemLabel = "items",
  className,
  "data-test-id": dataTestId,
}: PaginationComponentProps): JSX.Element | null => {
  const compactPagination = useMediaQuery("(max-width: 700px)");
  const safePageSize = Math.max(1, pageSize);
  const pageCount = Math.max(1, Math.ceil(totalItems / safePageSize));
  const firstItem = totalItems === 0 ? 0 : (currentPage - 1) * safePageSize + 1;
  const lastItem = Math.min(currentPage * safePageSize, totalItems);
  const rootClassName = [styles["pagination-component"], className]
    .filter(Boolean)
    .join(" ");

  return (
    <AppBox
      className={rootClassName}
      data-test-id={dataTestId}
    >
      <AppBox className={styles["pagination-component__page-size-controls"]}>
        <AppTypography variant="body2" className={styles["pagination-component__label"]}>
          Rows per page:
        </AppTypography>
        <Select
          size="small"
          value={safePageSize}
          onChange={(event) => onPageSizeChange(Number(event.target.value))}
          inputProps={{ "aria-label": "Rows per page" }}
          className={styles["pagination-component__page-size-select"]}
          renderValue={String}
          MenuProps={{
            anchorOrigin: { vertical: "top", horizontal: "left" },
            transformOrigin: { vertical: "bottom", horizontal: "left" },
            classes: { paper: styles["pagination-component__menu-paper"] },
          }}
        >
          {pageSizeOptions.map((option) => (
            <MenuItem
              className={styles["pagination-component__menu-item"]}
              key={option}
              value={option}
            >
              {option}
              {safePageSize === option && <CheckIcon className={styles["pagination-component__check-icon"]} />}
            </MenuItem>
          ))}
        </Select>
        <AppTypography variant="body2" className={styles["pagination-component__row-range"]}>
          {firstItem}–{lastItem} of {totalItems} {itemLabel}
        </AppTypography>
      </AppBox>

      <AppPagination
        count={pageCount}
        page={currentPage}
        onChange={onPageChange}
        shape="rounded"
        variant="outlined"
        disabled={totalItems === 0}
        siblingCount={compactPagination ? 0 : 1}
        boundaryCount={1}
        aria-label="Grid pages"
        className={styles["pagination-component__controls"]}
        data-test-id={dataTestId ? `${dataTestId}-controls` : undefined}
        renderItem={(item) => (
          <AppPaginationItem
            {...item}
            data-test-id={
              (() => {
    if (dataTestId) {
        if (item.type === "page") {
            return `${dataTestId}-page-${item.page}`;
        }
        else {
            return `${dataTestId}-${item.type}`;
        }
    }
    else {
        return undefined;
    }
})()
            }
          />
        )}
      />
    </AppBox>
  );
};

export default PaginationComponent;

