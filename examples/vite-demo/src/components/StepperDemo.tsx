import { useState } from "react";
import { NumberStepperInput } from "@simplishelf/polyform";

export function StepperDemo() {
  const [qty, setQty] = useState(4);
  return (
    <div style={{ maxWidth: 260 }}>
      <NumberStepperInput value={qty} min={1} max={100} onChange={setQty} />
    </div>
  );
}
