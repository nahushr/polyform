import { useState } from "react";
import { TextFieldInput } from "@simplishelf/polyform";

export function TextFieldDemo() {
  const [name, setName] = useState("Northstar Retail Group");
  const [bio, setBio] = useState("Outdoor apparel and technical gear storefront.");
  return (
    <div style={{ display: "grid", gap: 14, maxWidth: 460 }}>
      <TextFieldInput
        label="Company name"
        placeholder="Enter company name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <TextFieldInput
        label="Description"
        placeholder="Short description..."
        value={bio}
        onChange={(e) => setBio(e.target.value)}
        multiline
        rows={3}
      />
    </div>
  );
}
