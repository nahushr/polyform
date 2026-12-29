import { useState } from "react";
import { PasswordInput } from "@simplishelf/polyform";

export function PasswordDemo() {
  const [password, setPassword] = useState("Northstar#2026");
  return (
    <div style={{ maxWidth: 380 }}>
      <PasswordInput
        label="Password"
        placeholder="Create a password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        helperText="Toggle the eye icon to show or hide."
      />
    </div>
  );
}
