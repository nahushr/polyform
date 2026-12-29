import { useState } from "react";
import { MultipleFileUploadInput } from "@simplishelf/polyform";

export function MultipleFileUploadDemo() {
  const [files, setFiles] = useState<File[]>([]);
  return (
    <div style={{ width: "100%" }}>
      <MultipleFileUploadInput
        label=""
        value={files}
        onChange={setFiles}
        accept=".pdf,.csv,.xlsx,.png,.jpg"
        maxFiles={5}
        maxSizeMB={10}
      />
    </div>
  );
}
