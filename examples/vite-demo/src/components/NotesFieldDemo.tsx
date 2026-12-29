import { useForm } from "react-hook-form";
import { NotesField } from "@simplishelf/polyform";

export function NotesFieldDemo() {
  const { control, formState: { errors } } = useForm<{ notes: string }>({
    defaultValues: {
      notes: "Call receiving dock 30 minutes before arrival.",
    },
  });
  return (
    <div style={{ width: "100%" }}>
      <NotesField
        name="notes"
        control={control}
        errors={errors}
        label="Delivery notes"
        rows={3}
        placeholder="Add internal notes..."
      />
    </div>
  );
}
