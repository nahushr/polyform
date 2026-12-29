import { useState } from "react";
import { RatingInput } from "@simplishelf/polyform";

export function RatingDemo() {
  const [rating, setRating] = useState<number | null>(4);
  const [halfRating, setHalfRating] = useState<number | null>(3.5);
  return (
    <div style={{ display: "grid", gap: 18, maxWidth: 360 }}>
      <RatingInput
        label="Customer satisfaction"
        value={rating}
        onChange={setRating}
        helperText={rating ? `Selected: ${rating} / 5 stars` : "Click a star to rate"}
      />
      <RatingInput
        label="Product quality (half-star precision)"
        value={halfRating}
        onChange={setHalfRating}
        precision={0.5}
        helperText={halfRating ? `Selected: ${halfRating} / 5 stars` : "Click a star to rate"}
      />
    </div>
  );
}
