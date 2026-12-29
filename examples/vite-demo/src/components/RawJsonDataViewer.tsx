import { useEffect, useMemo, useState } from "react";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";

export interface RawJsonDataViewerProps {
  /** Human-readable dataset filename used for downloads. */
  fileName: string;
  /** Async loader returning the raw JSON array/object for the preview. */
  loadData: () => Promise<unknown>;
  /** Optional static URL for downloading large full datasets without buffering in React state. */
  downloadUrl?: string;
  /** Optional badge label overriding the computed record count (e.g. "1.83M postal codes"). */
  countLabel?: string;
  /** Maximum characters rendered in the live preview to keep the browser responsive. Downloads are always complete. */
  maxPreviewChars?: number;
}

export function RawJsonDataViewer({
  fileName,
  loadData,
  downloadUrl,
  countLabel,
  maxPreviewChars = 250_000,
}: Readonly<RawJsonDataViewerProps>): JSX.Element {
  const [rawData, setRawData] = useState<unknown>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    loadData()
      .then((data) => {
        if (!active) return;
        setRawData(data);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Failed to load JSON data.");
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [loadData]);

  const totalCount = (() => {
    if (Array.isArray(rawData)) {
        return rawData.length;
    }
    else {
        if (rawData && typeof rawData === "object") {
            return Object.keys(rawData).length;
        }
        else {
            if (rawData) {
                return 1;
            }
            else {
                return 0;
            }
        }
    }
})();

  const formattedJson = useMemo(() => {
    if (!rawData) return "";
    return JSON.stringify(rawData, null, 2);
  }, [rawData]);

  const isTruncated = formattedJson.length > maxPreviewChars;
  const previewJson = isTruncated
    ? `${formattedJson.slice(0, maxPreviewChars)}\n\n... (preview truncated for performance — click "Download .json" for the complete file)`
    : formattedJson;

  const handleDownload = (): void => {
    if (downloadUrl) {
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = fileName;
      link.click();
      return;
    }
    if (!formattedJson) return;
    const blob = new Blob([formattedJson], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div style={{ padding: "28px 16px", color: "#557063", fontSize: 13.5, textAlign: "center" }}>
        Loading {fileName}…
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: "20px 16px", color: "#b91c1c", background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 10, fontSize: 13.5 }}>
        {error}
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, width: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <span
          style={{
            fontSize: 11.5,
            fontWeight: 700,
            color: "#087d70",
            background: "#eef8f3",
            border: "1px solid #c6e2d5",
            borderRadius: 999,
            padding: "4px 10px",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {countLabel ?? `${totalCount.toLocaleString()} ${totalCount === 1 ? "record" : "records"}`}
        </span>
        <button
          type="button"
          onClick={handleDownload}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            height: 32,
            padding: "0 12px",
            borderRadius: 8,
            border: "1px solid #087d70",
            background: "#087d70",
            color: "#ffffff",
            fontSize: 12.5,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          <DownloadOutlinedIcon sx={{ fontSize: 15 }} />
          Download .json
        </button>
      </div>

      <div
        style={{
          border: "1px solid #dce9df",
          borderRadius: 12,
          overflow: "hidden",
          background: "#0f241d",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "8px 14px",
            background: "#132e25",
            borderBottom: "1px solid rgba(198, 226, 213, 0.16)",
            color: "#a8d4c1",
            fontSize: 11.5,
            fontWeight: 600,
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
          }}
        >
          <span>{fileName}</span>
          <span>
            {countLabel ?? `${totalCount.toLocaleString()} entries`}
            {(() => {
    if (downloadUrl) {
        return " · sample preview (download for full 34.3 MB file)";
    }
    else {
        if (isTruncated) {
            return " · preview truncated";
        }
        else {
            return "";
        }
    }
})()}
          </span>
        </div>
        <pre
          style={{
            margin: 0,
            padding: "14px 16px",
            maxHeight: 520,
            overflow: "auto",
            color: "#e6f5ee",
            fontSize: 12.5,
            lineHeight: 1.55,
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
          }}
        >
          <code>{previewJson}</code>
        </pre>
      </div>
    </div>
  );
}
