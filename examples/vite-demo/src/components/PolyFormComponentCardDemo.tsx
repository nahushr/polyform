import { PolyFormComponentCard } from "@simplishelf/polyform";
import { compileShowcaseComponent } from "./compileShowcaseCode";

const sampleCode = `import { useState } from "react";
import { TextFieldInput } from "@simplishelf/polyform";

export function ProfileCard() {
  const [name, setName] = useState("Northstar Retail Group");
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <TextFieldInput
        label="Company name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </div>
  );
}`;

export function PolyFormComponentCardDemo(): JSX.Element {
  return (
    <PolyFormComponentCard
      title="ProfileCard"
      subtitle="Edit the React code tab and click Run in Preview, or switch between Desktop, Tablet, and Mobile."
      code={sampleCode}
      compiler={compileShowcaseComponent}
      showModeTabs
      showDeviceTabs
    />
  );
}
