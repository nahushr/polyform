import { useState } from "react";
import { LazyAutocompleteInput, type LazyFetchResult } from "@simplishelf/polyform";

const LAZY_PEOPLE = [
  { value: "1", label: "Avery Morgan" },
  { value: "2", label: "Jordan Patel" },
  { value: "3", label: "Maya Chen" },
  { value: "4", label: "Liam Brooks" },
  { value: "5", label: "Sofia Alvarez" },
  { value: "6", label: "Noah Kim" },
  { value: "7", label: "Emma Rossi" },
  { value: "8", label: "Oliver Singh" },
];

function fetchLazyPeople(
  searchText: string,
  start: number,
  pageSize: number,
): Promise<LazyFetchResult> {
  const q = searchText.trim().toLowerCase();
  const filtered = q
    ? LAZY_PEOPLE.filter((item) => item.label.toLowerCase().includes(q))
    : LAZY_PEOPLE;
  const options = filtered.slice(start, start + pageSize);
  return Promise.resolve({
    options,
    hasMore: start + pageSize < filtered.length,
    totalCount: filtered.length,
  });
}

export function LazyAutocompleteDemo() {
  const [selected, setSelected] = useState<string | number | null>(
    LAZY_PEOPLE[0].value,
  );
  return (
    <div style={{ maxWidth: 360 }}>
      <LazyAutocompleteInput
        label="Account owner"
        placeholder="Search team members..."
        fetchOptions={fetchLazyPeople}
        pageSize={4}
        initialOption={LAZY_PEOPLE[0]}
        value={selected}
        onChange={(_e, next) => setSelected(next?.value ?? null)}
      />
    </div>
  );
}
