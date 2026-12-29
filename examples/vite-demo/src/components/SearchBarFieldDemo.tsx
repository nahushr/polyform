import { useState } from "react";
import { SearchBarField } from "@simplishelf/polyform";

export function SearchBarFieldDemo() {
  const [query, setQuery] = useState("");
  return (
    <SearchBarField
      value={query}
      onChange={setQuery}
      onSearch={(next) => console.log("Search:", next)}
    />
  );
}
