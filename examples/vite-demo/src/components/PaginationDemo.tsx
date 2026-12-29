import { useState } from "react";
import { PaginationComponent } from "@simplishelf/polyform";

export function PaginationDemo() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  return (
    <PaginationComponent
      totalItems={2400}
      pageSize={pageSize}
      currentPage={page}
      itemLabel="products"
      onPageChange={(_e, nextPage) => setPage(nextPage)}
      onPageSizeChange={(nextPageSize) => {
        setPageSize(nextPageSize);
        setPage(1);
      }}
    />
  );
}
