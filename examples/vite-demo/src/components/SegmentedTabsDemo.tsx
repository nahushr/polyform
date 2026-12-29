import { useState } from "react";
import { SegmentedTabsInput } from "@simplishelf/polyform";

export function SegmentedTabsDemo() {
  const [tab, setTab] = useState("overview");
  return (
    <SegmentedTabsInput
      ariaLabel="Demo view tabs"
      options={[
        { value: "overview", label: "Overview" },
        { value: "specs", label: "Specifications" },
        { value: "inventory", label: "Inventory" },
      ]}
      value={tab}
      onChange={setTab}
    />
  );
}
