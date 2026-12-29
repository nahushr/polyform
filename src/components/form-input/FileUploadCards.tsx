import { useRef, type ChangeEvent } from "react";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import PictureAsPdfOutlinedIcon from "@mui/icons-material/PictureAsPdfOutlined";
import InsertDriveFileOutlinedIcon from "@mui/icons-material/InsertDriveFileOutlined";

export interface UploadedFileCardItem {
  id: string;
  name: string;
  /** File extension badge (e.g. "PDF", "JPG", "CSV"). */
  extension?: string;
  /** Optional download URL or data URL. */
  url?: string;
  sizeLabel?: string;
}

export interface FileUploadCardsProps {
  title?: string;
  files: readonly UploadedFileCardItem[];
  maxFiles?: number;
  maxSizeLabel?: string;
  accept?: string;
  onAddFiles?: (fileList: File[]) => void;
  onDownload?: (file: UploadedFileCardItem) => void;
  onDelete?: (id: string) => void;
  disabled?: boolean;
  className?: string;
}

const getBadgeTone = (ext: string) => {
  const upper = ext.toUpperCase();
  if (upper === "PDF") return { bg: "#fef2f2", text: "#dc2626", icon: <PictureAsPdfOutlinedIcon sx={{ fontSize: 18 }} /> };
  if (["JPG", "JPEG", "PNG", "WEBP", "SVG"].includes(upper)) {
    return { bg: "#eef2ff", text: "#4f46e5", icon: <ImageOutlinedIcon sx={{ fontSize: 18 }} /> };
  }
  return { bg: "#eef8f3", text: "#087d70", icon: <InsertDriveFileOutlinedIcon sx={{ fontSize: 18 }} /> };
};

/**
 * File uploader with individual file cards (icon, filename, extension pill,
 * Download button, Delete trash button) plus dashed drag-and-drop Browse zone.
 */
const FileUploadCards = ({
  title = "Attachments",
  files,
  maxFiles = 10,
  maxSizeLabel = "2.5 MB each",
  accept,
  onAddFiles,
  onDownload,
  onDelete,
  disabled = false,
  className,
}: Readonly<FileUploadCardsProps>): JSX.Element => {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const selected = Array.from(event.target.files ?? []);
    if (selected.length > 0) onAddFiles?.(selected);
    event.target.value = "";
  };

  return (
    <div
      className={className}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 14,
        width: "100%",
        padding: 16,
        borderRadius: 14,
        border: "1px solid #e1eae4",
        background: "#ffffff",
        boxSizing: "border-box",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <span style={{ fontSize: 15, fontWeight: 700, color: "#173e2c" }}>{title}</span>
        <span style={{ fontSize: 12.5, color: "#60776c" }}>
          {files.length} / {maxFiles} files
        </span>
      </div>

      {files.length > 0 && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: 12,
          }}
        >
          {files.map((file) => {
            const ext = file.extension ?? file.name.split(".").pop()?.toUpperCase() ?? "FILE";
            const tone = getBadgeTone(ext);
            return (
              <div
                key={file.id}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  padding: 12,
                  borderRadius: 12,
                  border: "1px solid #e1eae4",
                  background: "#ffffff",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                    <span
                      style={{
                        flex: "0 0 36px",
                        width: 36,
                        height: 36,
                        borderRadius: 10,
                        background: tone.bg,
                        color: tone.text,
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {tone.icon}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div
                        title={file.name}
                        style={{
                          fontSize: 13,
                          fontWeight: 700,
                          color: "#173e2c",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {file.name}
                      </div>
                      {file.sizeLabel && (
                        <div style={{ fontSize: 11.5, color: "#6c8277" }}>{file.sizeLabel}</div>
                      )}
                    </div>
                  </div>
                  <span
                    style={{
                      flexShrink: 0,
                      fontSize: 10.5,
                      fontWeight: 700,
                      padding: "2px 7px",
                      borderRadius: 6,
                      background: tone.bg,
                      color: tone.text,
                      textTransform: "uppercase",
                    }}
                  >
                    {ext}
                  </span>
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => {
                      if (onDownload) {
                        onDownload(file);
                      } else if (file.url) {
                        const a = document.createElement("a");
                        a.href = file.url;
                        a.download = file.name;
                        a.click();
                      }
                    }}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                      height: 30,
                      padding: "0 12px",
                      borderRadius: 8,
                      border: "1px solid #c6e2d5",
                      background: "#eef8f3",
                      color: "#087d70",
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: disabled ? "not-allowed" : "pointer",
                    }}
                  >
                    <DownloadOutlinedIcon sx={{ fontSize: 15 }} />
                    Download
                  </button>
                  <button
                    type="button"
                    disabled={disabled}
                    aria-label={`Delete ${file.name}`}
                    onClick={() => onDelete?.(file.id)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 30,
                      height: 30,
                      borderRadius: 8,
                      border: "1px solid #e5e7eb",
                      background: "#ffffff",
                      color: "#dc2626",
                      cursor: disabled ? "not-allowed" : "pointer",
                    }}
                  >
                    <DeleteOutlineOutlinedIcon sx={{ fontSize: 16 }} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          padding: "22px 16px",
          borderRadius: 12,
          border: "1px dashed #cbd5cf",
          background: "#f7fbf8",
          textAlign: "center",
        }}
      >
        <CloudUploadOutlinedIcon sx={{ fontSize: 26, color: "#6c8277" }} />
        <div style={{ fontSize: 13, color: "#4b6358" }}>Drag files here or</div>
        <button
          type="button"
          disabled={disabled || files.length >= maxFiles}
          onClick={() => inputRef.current?.click()}
          style={{
            height: 34,
            padding: "0 16px",
            borderRadius: 8,
            border: "1px solid #cbd5cf",
            background: "#ffffff",
            color: "#173e2c",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            cursor: disabled || files.length >= maxFiles ? "not-allowed" : "pointer",
          }}
        >
          Browse Files
        </button>
        <div style={{ fontSize: 11.5, color: "#6c8277" }}>
          Up to {maxFiles} files · {maxSizeLabel}
        </div>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={accept}
          onChange={handleFileChange}
          style={{ display: "none" }}
        />
      </div>
    </div>
  );
};

export default FileUploadCards;
