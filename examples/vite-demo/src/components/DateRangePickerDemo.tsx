import { useState } from "react";
import { DateRangePickerInput, type DateRangeValue } from "@simplishelf/polyform";

export function DateRangePickerDemo() {
  const [range, setRange] = useState<DateRangeValue>({
    start: new Date(2026, 3, 10),
    end: new Date(2026, 3, 24),
  });
  return (
    <div style={{ maxWidth: 360 }}>
      <DateRangePickerInput
        label="Promotion window"
        value={range}
        onChange={setRange}
      />
    </div>
  );
}
