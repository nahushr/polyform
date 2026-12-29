import { useState } from "react";
import { LogoUploadInput } from "@simplishelf/polyform";

export function LogoUploadDemo() {
  const [logoUrl, setLogoUrl] = useState("");
  return (
    <LogoUploadInput
      value={logoUrl}
      onChange={setLogoUrl}
      label="Company logo / icon"
      helperText="PNG, JPG, or SVG · Recommended 150×150px"
      style={{ width: "100%" }}
    />
  );
}
