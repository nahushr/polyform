import { useState } from "react";
import { TimePickerInput } from "@simplishelf/polyform";

export function TimePickerDemo() {
  const [time, setTime] = useState<Date | null>(new Date(2026, 3, 21, 9, 30));
  return (
    <div style={{ maxWidth: 320 }}>
      <TimePickerInput
        label="Daily cutoff time"
        value={time}
        onChange={setTime}
        minutesStep={15}
      />
    </div>
  );
}
