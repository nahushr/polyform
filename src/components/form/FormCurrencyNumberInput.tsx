import { useWatch, type Control, type FieldValues, type Path } from "react-hook-form";
import CurrencyNumberInput, { type CurrencyNumberInputProps } from "../form-input/CurrencyNumberInput";

interface FormCurrencyNumberInputProps<TFieldValues extends FieldValues> extends CurrencyNumberInputProps {
  control: Control<TFieldValues>;
  currencyFieldName: Path<TFieldValues>;
}

/** Subscribe to the related currency without subscribing the whole form. */
export default function FormCurrencyNumberInput<TFieldValues extends FieldValues>({
  control,
  currencyFieldName,
  ...props
}: Readonly<FormCurrencyNumberInputProps<TFieldValues>>): JSX.Element {
  const currency = useWatch({ control, name: currencyFieldName });
  return <CurrencyNumberInput {...props} currency={typeof currency === "string" ? currency : "USD"} />;
}
