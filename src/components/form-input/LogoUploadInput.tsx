import { useCallback, useRef, type ChangeEvent, type CSSProperties, type ReactNode } from "react";
import Avatar from "@mui/material/Avatar";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import PhotoCameraOutlinedIcon from "@mui/icons-material/PhotoCameraOutlined";
import { PolyFormActionButton } from "../form/PolyFormCards";

export interface LogoUploadInputProps {
  /** Current image URL or data URL. */
  value?: string;
  /** Called with the uploaded data URL (or empty string on remove). */
  onChange: (nextValue: string) => void;
  /** Primary heading displayed next to the logo preview. */
  label?: string;
  /** Secondary hint displayed below the label. */
  helperText?: string;
  /** Accepted file MIME types or extensions. */
  accept?: string;
  /** Optional maximum file size in megabytes. */
  maxSizeMB?: number;
  /** Button label when no logo is set. */
  uploadLabel?: string;
  /** Button label when a logo is already set. */
  changeLabel?: string;
  /** Label for the destructive remove button. */
  removeLabel?: string;
  /** Optional custom fallback icon rendered inside the empty Avatar. */
  fallbackIcon?: ReactNode;
  disabled?: boolean;
  testId?: string;
  className?: string;
  style?: CSSProperties;
}

const removeButtonSx = {
  color: "#b91c1c !important",
  borderColor: "#fca5a5 !important",
  backgroundColor: "#fff !important",
  "& .MuiSvgIcon-root": {
    color: "#b91c1c !important",
  },
  "&:hover": {
    backgroundColor: "#fef2f2 !important",
    borderColor: "#ef4444 !important",
    color: "#991b1b !important",
  },
} as const;

/**
 * Reusable dashed logo / icon / avatar upload control with rounded preview,
 * Upload / Change button, and refined red outlined Remove button.
 */
const LogoUploadInput = ({
  value = "",
  onChange,
  label = "Company logo / icon",
  helperText = "Upload a JPG, PNG, SVG, or WebP logo.",
  accept = "image/*",
  maxSizeMB,
  uploadLabel = "Upload logo",
  changeLabel = "Change logo",
  removeLabel = "Remove",
  fallbackIcon,
  disabled = false,
  testId = "logo-upload",
  className,
  style,
}: Readonly<LogoUploadInputProps>): JSX.Element => {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;
      if (maxSizeMB && file.size > maxSizeMB * 1024 * 1024) {
        event.target.value = "";
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const result = typeof reader.result === "string" ? reader.result : "";
        if (result) {
          onChange(result);
        }
      };
      reader.readAsDataURL(file);
      event.target.value = "";
    },
    [maxSizeMB, onChange],
  );

  const handleRemove = useCallback(() => {
    onChange("");
  }, [onChange]);

  return (
    <div
      className={className}
      data-testid={testId}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        flexWrap: "wrap",
        padding: "14px 16px",
        borderRadius: 12,
        border: "1px dashed #c8d9ce",
        background: "#f7fbf8",
        ...style,
      }}
    >
      <Avatar
        src={value || undefined}
        variant="rounded"
        alt={label}
        sx={{
          width: 64,
          height: 64,
          borderRadius: 2.5,
          bgcolor: "#e7f5ef",
          color: "#087d70",
          fontSize: 22,
          fontWeight: 700,
          border: "2px solid #dce9df",
          flexShrink: 0,
        }}
      >
        {fallbackIcon ?? <BusinessOutlinedIcon sx={{ fontSize: 28 }} />}
      </Avatar>

      <div style={{ flex: 1, minWidth: 180 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: "#173e2c", lineHeight: 1.3 }}>
          {label}
        </div>
        {helperText && (
          <p style={{ margin: "2px 0 0", fontSize: 12.5, color: "#5c7268", lineHeight: 1.4 }}>
            {helperText}
          </p>
        )}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleFileChange}
          style={{ display: "none" }}
          disabled={disabled}
          data-testid={`${testId}-input`}
        />
        <PolyFormActionButton
          type="button"
          appearance="secondary"
          startIcon={<PhotoCameraOutlinedIcon fontSize="small" />}
          onClick={() => inputRef.current?.click()}
          disabled={disabled}
          data-testid={`${testId}-upload-btn`}
        >
          {value ? changeLabel : uploadLabel}
        </PolyFormActionButton>
        {value && (
          <PolyFormActionButton
            type="button"
            appearance="secondary"
            variant="outlined"
            startIcon={<DeleteOutlineOutlinedIcon fontSize="small" />}
            onClick={handleRemove}
            disabled={disabled}
            sx={removeButtonSx}
            data-testid={`${testId}-remove-btn`}
          >
            {removeLabel}
          </PolyFormActionButton>
        )}
      </div>
    </div>
  );
};

export default LogoUploadInput;
