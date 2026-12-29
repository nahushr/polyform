import { useState } from "react";
import { DateTimePickerInput, type DateTimeValue } from "@simplishelf/polyform";

export function DateTimePickerDemo() {
  const [value, setValue] = useState<DateTimeValue>({
    dateTime: new Date(2026, 3, 21, 10, 30),
    timezone: "America/New_York",
  });
  return (
    <div style={{ maxWidth: 580 }}>
      <DateTimePickerInput
        dateTimeLabel="Scheduled publish time"
        timezoneLabel="Timezone"
        layout="horizontal"
        value={value}
        onChange={setValue}
      />
    </div>
  );
}
