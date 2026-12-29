import ImageSlotsUpload, {
  type ImageUploadSlot,
} from "./ImageSlotsUpload";

export const PACKAGE_ATTACHMENT_LIMIT = 5;

export interface PackageAttachmentsProps {
  className?: string;
  /** Fixed package attachment slots. Empty slots may be omitted or represented by an empty string. */
  values?: Array<string | undefined>;
  /** Called with all five slots whenever an image is added or removed. */
  onChange?: (values: string[]) => void;
  disabled?: boolean;
  showHeader?: boolean;
}

const packageSlots: ImageUploadSlot[] = Array.from(
  { length: PACKAGE_ATTACHMENT_LIMIT },
  (_, index) => ({ label: `Image ${index + 1}` }),
);

export const PackageAttachments = ({
  className,
  values = [],
  onChange,
  disabled = false,
  showHeader = true,
}: PackageAttachmentsProps): JSX.Element => {
  return (
    <ImageSlotsUpload
      slots={packageSlots}
      values={values}
      onChange={onChange}
      disabled={disabled}
      showHeader={showHeader}
      headerLabel="Package Images"
      className={className}
    />
  );
};

export default PackageAttachments;

