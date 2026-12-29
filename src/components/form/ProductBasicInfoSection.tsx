import type { FieldValues } from "react-hook-form";
import PolyForm, {
  type PolyFormProps,
  type SectionConfig,
} from "./PolyForm";

export interface ProductBasicInfoSectionProps<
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
  className,
  cardClassName,
  sectionTitleClassName,
  dividerClassName,
  dividerSpacerClassName,
}: Readonly<ProductBasicInfoSectionProps<TFieldValues>>): JSX.Element => (
  <PolyForm<TFieldValues>
    cards={[{ id: "product-details", header, subtitle, sections }]}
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

export default ProductBasicInfoSection;
