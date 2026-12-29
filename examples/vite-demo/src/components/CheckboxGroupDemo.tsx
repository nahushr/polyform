import { useState } from "react";
import { CheckboxGroupInput } from "@simplishelf/polyform";

export function CheckboxGroupDemo() {
  const [channels, setChannels] = useState<Array<string | number>>(["email", "sms"]);
  return (
    <div style={{ maxWidth: 460 }}>
      <CheckboxGroupInput
        label="Notification channels"
        row
        options={[
          { value: "email", label: "Email" },
          { value: "sms", label: "SMS" },
          { value: "push", label: "Push" },
          { value: "webhook", label: "Webhook" },
        ]}
        value={channels}
        onChange={setChannels}
        helperText="Select one or more delivery channels."
      />
    </div>
  );
}
