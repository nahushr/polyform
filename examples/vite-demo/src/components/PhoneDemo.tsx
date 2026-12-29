import { useState } from "react";
import { PhoneInput } from "@simplishelf/polyform";

export function PhoneDemo() {
  const [phone, setPhone] = useState("+14155552671");
  return (
    <div style={{ maxWidth: 380 }}>
      <PhoneInput
        label="Phone number"
        value={phone}
        onChange={(next) =>
          setPhone(typeof next === "string" ? next : next?.target?.value ?? "")
        }
      />
    </div>
  );
}
