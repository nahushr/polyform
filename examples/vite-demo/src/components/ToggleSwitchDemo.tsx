import { useState } from "react";
import { GroupedToggleSwitch } from "@simplishelf/polyform";

export function ToggleSwitchDemo() {
  const [values, setValues] = useState<Record<string, boolean>>({
    email: true,
    sms: false,
  });
  return (
    <GroupedToggleSwitch
      values={values}
      onChange={setValues}
      items={[
        { id: "email", label: "Email" },
        { id: "sms", label: "SMS" },
      ]}
    />
  );
}
