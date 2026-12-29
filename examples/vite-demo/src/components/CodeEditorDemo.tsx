import { useState } from "react";
import { CodeEditorInput } from "@simplishelf/polyform";

export function CodeEditorDemo() {
  const [code, setCode] = useState(
    `<section style="padding: 24px; font-family: Inter, sans-serif;">\n  <h1>Hello PolyForm</h1>\n  <p>Edit live HTML, CSS, and JS files.</p>\n</section>`,
  );
  return (
    <CodeEditorInput
      language="html"
      value={code}
      onChange={setCode}
      maxHeight="340px"
    />
  );
}
