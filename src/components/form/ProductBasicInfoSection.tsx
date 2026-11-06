import type {
  Control,
  FieldErrors,
  FieldValues,
  UseFormSetValue,
  UseFormTrigger,
} from "react-hook-form";
import PolyForm, { type SectionConfig } from "./PolyForm";

export interface ProductBasicInfoSectionProps<
  TFieldValues extends FieldValues = FieldValues,
> {
  header: string;
  subtitle: string;
  sections: Array<SectionConfig<TFieldValues>>;
  control?: Control<TFieldValues>;
  errors?: FieldErrors<TFieldValues>;
  disabled?: boolean;
  isView?: boolean;
  values?: TFieldValues;
  setValue?: UseFormSetValue<TFieldValues>;
  trigger?: UseFormTrigger<TFieldValues>;
  cardClassName?: string;
  sectionTitleClassName?: string;
  dividerClassName?: string;
  dividerSpacerClassName?: string;
}

/** Renders the parent-product portion of the product editor. */
export const ProductBasicInfoSection = <
  TFieldValues extends FieldValues = FieldValues,
>({
  header,
  subtitle,
  sections,
  control,
  errors,
  disabled,
  isView = false,
  values,
  setValue,
  trigger,
  cardClassName,
  sectionTitleClassName,
  dividerClassName,
  dividerSpacerClassName,
}: ProductBasicInfoSectionProps<TFieldValues>): JSX.Element => (
  <PolyForm<TFieldValues>
    cards={[{ id: "product-details", header, subtitle, sections }]}
    control={control}
    errors={errors}
    disabled={disabled}
    isView={isView}
    values={values}
    setValue={setValue}
    trigger={trigger}
    classNames={{
      card: cardClassName,
      sectionTitle: sectionTitleClassName,
      divider: dividerClassName,
      dividerSpacer: dividerSpacerClassName,
    }}
  />
);

export default ProductBasicInfoSection;
