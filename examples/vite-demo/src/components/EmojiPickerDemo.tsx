import { useState } from "react";
import { EmojiPickerInput } from "@simplishelf/polyform";

export function EmojiPickerDemo() {
  const [emoji, setEmoji] = useState("🚀");
  return (
    <EmojiPickerInput
      label="Pick an emoji"
      value={emoji}
      onChange={(nextEmoji) => setEmoji(nextEmoji)}
    />
  );
}
