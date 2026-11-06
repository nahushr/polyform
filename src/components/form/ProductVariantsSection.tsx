import type {
  Control,
  FieldErrors,
  FieldValues,
  UseFormSetValue,
  UseFormTrigger,
} from "react-hook-form";
import PolyForm, { type SectionConfig } from "./PolyForm";

export interface ProductVariantsSectionProps<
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
  appearance?: "default" | "embedded";
  cardClassName?: string;
  sectionTitleClassName?: string;
  dividerClassName?: string;
  dividerSpacerClassName?: string;
}

/** Renders the canonical variant and inventory portion of the product editor. */
export const ProductVariantsSection = <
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
  appearance = "default",
  cardClassName,
  sectionTitleClassName,
  dividerClassName,
  dividerSpacerClassName,
}: ProductVariantsSectionProps<TFieldValues>): JSX.Element => (
  <PolyForm<TFieldValues>
    cards={[{ id: "product-variants", appearance, header, subtitle, sections }]}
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

export default ProductVariantsSection;
