import { useForm } from "react-hook-form";
import { type AddressableFormValues, AddressFormController } from "@simplishelf/polyform";

export function AddressFormDemo() {
  const { control, formState: { errors }, setValue, trigger } = useForm<AddressableFormValues>({
    defaultValues: {
      address: {
        streetAddress: "1200 Market St",
        streetAddress2: "Suite 400",
        city: "San Francisco",
        state: "CA",
        postalCode: "94102",
        country: "United States",
        addressType: "Warehouse",
      },
    },
  });
  return (
    <div style={{ width: "100%" }}>
      <AddressFormController
        name="address"
        control={control}
        errors={errors}
        setValue={setValue}
        trigger={trigger}
      />
    </div>
  );
}
