import { useState } from "react";
import { RichTextEditor } from "@simplishelf/polyform";

export function RichTextEditorDemo() {
  const [html, setHtml] = useState(
    "<h3>Shipping Policy</h3><p>Orders placed before <strong>2:00 PM</strong> ship the same business day.</p>",
  );
  return (
    <RichTextEditor
      value={html}
      onChange={setHtml}
      placeholder="Write formatted content..."
    />
  );
}
