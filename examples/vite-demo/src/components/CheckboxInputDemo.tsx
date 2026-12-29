import { useState } from "react";
import { CheckboxInput } from "@simplishelf/polyform";

export function CheckboxInputDemo() {
  const [active, setActive] = useState(true);
  return (
    <div>
      <CheckboxInput
        label="Active"
        checked={active}
        onChange={setActive}
      />
    </div>
  );
}
