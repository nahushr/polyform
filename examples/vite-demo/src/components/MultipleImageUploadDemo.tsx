import { useState } from "react";
import { MultipleImageUploadInput } from "@simplishelf/polyform";

export function MultipleImageUploadDemo() {
  const [images, setImages] = useState<Record<string, string>>({
    "front.jpg": "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=400&q=80",
    "detail.jpg": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
  });
  return (
    <MultipleImageUploadInput
      value={images}
      onChange={setImages}
      maxFiles={8}
      maxSizeMB={5}
    />
  );
}
