import { useState } from "react";
import { GroupedCheckboxList } from "@simplishelf/polyform";

export function CheckboxPermissionCardDemo() {
  const [selected, setSelected] = useState<string[]>(["orders"]);
  return (
    <GroupedCheckboxList
      selectedIds={selected}
      onChange={setSelected}
      items={[
        { id: "orders", label: "Orders" },
        { id: "inventory", label: "Inventory" },
        { id: "customers", label: "Customers" },
      ]}
    />
  );
}
