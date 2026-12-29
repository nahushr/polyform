import { useState } from "react";
import { DatePickerInput } from "@simplishelf/polyform";

export function DatePickerDemo() {
  const [date, setDate] = useState<Date | null>(new Date(2026, 3, 15));
  return (
    <div style={{ maxWidth: 320 }}>
      <DatePickerInput
        label="Launch date"
        value={date}
        onChange={setDate}
      />
    </div>
  );
}
