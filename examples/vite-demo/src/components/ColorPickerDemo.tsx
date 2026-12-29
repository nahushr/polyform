import { useState } from "react";
import { ColorPickerInput } from "@simplishelf/polyform";

export function ColorPickerDemo() {
  const [color, setColor] = useState("#087d70");
  return (
    <div style={{ maxWidth: 340 }}>
      <ColorPickerInput label="Brand color" value={color} onChange={setColor} />
    </div>
  );
}
