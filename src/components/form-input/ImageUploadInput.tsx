import type { ReactNode } from "react";

import ImageSlotsUpload from "./ImageSlotsUpload";

export interface ImageUploadInputProps {
  className?: string;
  value: string;
  onChange: (base64: string) => void;
  disabled?: boolean;
  label?: string;
  required?: boolean;
  error?: boolean;
  helperText?: string;
  accept?: string;
  maxSizeMB?: number;
  uploadAction?: ReactNode;
}

/**
 * Single-slot adapter around the shared fixed-slot image uploader.
 */
const ImageUploadInput = ({
  value,
  className,
  onChange,
  disabled = false,
  label = "Upload Photo",
  required = false,
  error = false,
  helperText,
  accept = "image/*",
  maxSizeMB = 5,
  uploadAction,
}: ImageUploadInputProps): JSX.Element => {
  return (
    <ImageSlotsUpload
      slots={[{ label, required }]}
      values={[value]}
      onChange={(values) => onChange(values[0] ?? "")}
      disabled={disabled}
      error={error}
      helperText={helperText}
      showHeader={false}
      maxSizeMB={maxSizeMB}
      accept={accept}
      uploadAction={uploadAction}
      className={className}
    />
  );
};

export default ImageUploadInput;
