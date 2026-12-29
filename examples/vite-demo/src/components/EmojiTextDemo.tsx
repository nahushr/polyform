import { useState } from "react";
import { EmojiTextInput } from "@simplishelf/polyform";

export function EmojiTextDemo() {
  const [text, setText] = useState("Ready for dispatch 🚀");
  return (
    <div style={{ maxWidth: 460 }}>
      <EmojiTextInput label="Status note" value={text} onChange={setText} maxLength={120} />
    </div>
  );
}
