import { useState } from "react";
import { SliderInput } from "@simplishelf/polyform";

export function SliderDemo() {
  const [single, setSingle] = useState<number | number[]>(65);
  const [range, setRange] = useState<number | number[]>([20, 80]);
  return (
    <div style={{ display: "grid", gap: 24, maxWidth: 460 }}>
      <SliderInput
        label="Discount threshold"
        value={single}
        onChange={setSingle}
        min={0}
        max={100}
        unit="%"
        helperText="Single-thumb percentage slider."
      />
      <SliderInput
        label="Price range"
        range
        value={range}
        onChange={setRange}
        min={0}
        max={200}
        step={5}
        unit="$"
        marks={[
          { value: 0, label: "$0" },
          { value: 100, label: "$100" },
          { value: 200, label: "$200" },
        ]}
        helperText="Dual-thumb range slider."
      />
    </div>
  );
}
