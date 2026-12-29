import { useState } from "react";
import { ImageSlotsUpload } from "@simplishelf/polyform";

export function ImageSlotsDemo() {
  const [slots, setSlots] = useState<string[]>([
    "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=400&q=80",
    "",
    "",
  ]);
  const slotLabels = [
    { label: "Main", required: true },
    ...Array.from({ length: 11 }, (_, idx) => ({ label: `Additional ${idx + 1}` })),
  ];
  return (
    <ImageSlotsUpload
      headerLabel="Product images (12 slots · max 3 columns)"
      slots={slotLabels}
      values={slots}
      onChange={setSlots}
    />
  );
}
