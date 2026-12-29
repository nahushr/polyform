import { useState } from "react";
import { FileUploadCards, type UploadedFileCardItem } from "@simplishelf/polyform";

export function FileUploadCardsDemo() {
  const [files, setFiles] = useState<UploadedFileCardItem[]>([
    { id: "1", name: "shipment-100101-waybill.jpg", extension: "JPG", sizeLabel: "420 KB" },
    { id: "2", name: "shipment-100101-inspection.pdf", extension: "PDF", sizeLabel: "1.1 MB" },
  ]);
  return (
    <FileUploadCards
      title="Other evidence"
      files={files}
      maxFiles={10}
      maxSizeLabel="2.38 MB each"
      onAddFiles={(incoming) =>
        setFiles((prev) => [
          ...prev,
          ...incoming.map((f, idx) => ({
            id: `${Date.now()}-${idx}`,
            name: f.name,
            extension: f.name.split(".").pop()?.toUpperCase() ?? "FILE",
            sizeLabel: `${Math.max(1, Math.round(f.size / 1024))} KB`,
          })),
        ])
      }
      onDelete={(id) => setFiles((prev) => prev.filter((item) => item.id !== id))}
    />
  );
}
