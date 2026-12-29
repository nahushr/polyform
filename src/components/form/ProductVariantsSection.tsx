import type { FieldValues } from "react-hook-form";
import PolyForm, {
  type PolyFormProps,
  type SectionConfig,
} from "./PolyForm";

export interface ProductVariantsSectionProps<
  TFieldValues extends FieldValues = FieldValues,
> {
  className?: string;
  header: string;
  subtitle: string;
  sections: Array<SectionConfig<TFieldValues>>;
  control?: NonNullable<PolyFormProps<TFieldValues>["control"]>;
  errors?: NonNullable<PolyFormProps<TFieldValues>["errors"]>;
  disabled?: boolean;
  isView?: boolean;
  values?: TFieldValues;
  setValue?: NonNullable<PolyFormProps<TFieldValues>["setValue"]>;
  trigger?: NonNullable<PolyFormProps<TFieldValues>["trigger"]>;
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
  className,
  appearance = "default",
  cardClassName,
  sectionTitleClassName,
  dividerClassName,
  dividerSpacerClassName,
}: Readonly<ProductVariantsSectionProps<TFieldValues>>): JSX.Element => (
  <PolyForm<TFieldValues>
    cards={[{ id: "product-variants", appearance, header, subtitle, sections }]}
    control={control}
    errors={errors}
    disabled={disabled}
    isView={isView}
    values={values}
    setValue={setValue}
    trigger={trigger}
    className={className}
    classNames={{
      card: cardClassName,
      sectionTitle: sectionTitleClassName,
      divider: dividerClassName,
      dividerSpacer: dividerSpacerClassName,
    }}
  />
);

export default ProductVariantsSection;
