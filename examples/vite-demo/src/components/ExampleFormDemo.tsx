import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  FieldType,
  PolyForm,
  PolyFormButton,
  PolyFormTestFillButton,
  type FormCardConfig,
  type LazyOption,
} from "@simplishelf/polyform";

import { fillDemoFormData } from "../utils/fillDemoFormData";
import styles from "./ExampleFormDemo.module.scss";

interface ExampleFormValues {
  firstName: string;
  email: string;
  assignedAgentId: number;
  notes: string;
}

export function ExampleFormDemo(): JSX.Element {
  const [isView, setIsView] = useState(false);
  const [lazyOptions, setLazyOptions] = useState<Record<string, LazyOption>>({});
  const [submittedValues, setSubmittedValues] = useState<ExampleFormValues | null>(null);
  const form = useForm<ExampleFormValues>({
    defaultValues: {
      firstName: "Avery",
      email: "avery@northstar.example",
      assignedAgentId: 101,
      notes: "Follow up about the spring collection.",
    },
  });
  const values = form.watch();
  const cards: Array<FormCardConfig<ExampleFormValues>> = [
    {
      header: "Contact details",
      subtitle: "Edit the fields, submit them, or switch to the read-only presentation.",
      sections: [
        {
          fields: [
            {
              name: "firstName",
              label: "First name",
              required: true,
              placeholder: "Enter first name",
              gridSize: { xs: 12, sm: 6 },
            },
            {
              name: "email",
              label: "Email",
              type: FieldType.Email,
              required: true,
              placeholder: "name@company.com",
              gridSize: { xs: 12, sm: 6 },
            },
            {
              name: "assignedAgentId",
              label: "Assigned agent",
              type: FieldType.LazyAutocomplete,
              placeholder: "Search agents",
              initialOption: { value: 101, label: "Avery Morgan" },
              lazyPageSize: 10,
              fetchOptions: async (search, start, pageSize) => {
                const options = [
                  { value: 101, label: "Avery Morgan" },
                  { value: 102, label: "Jordan Lee" },
                  { value: 103, label: "Morgan Patel" },
                ].filter((option) => option.label.toLowerCase().includes(search.toLowerCase()));
                const page = options.slice(start, start + pageSize);
                return { options: page, hasMore: start + page.length < options.length };
              },
              gridSize: { xs: 12, sm: 6 },
            },
            {
              name: "notes",
              label: "Notes",
              type: FieldType.Textarea,
              rows: 3,
              placeholder: "Add a short note",
              gridSize: { xs: 12, sm: 6 },
            },
          ],
        },
      ],
    },
  ];

  return (
    <div className={styles.root}>
      <form
        className={styles.form}
        onSubmit={form.handleSubmit((nextValues) => setSubmittedValues(nextValues))}
      >
        <div className={styles.modeRow}>
          <label className={styles.modeToggle}>
            <input
              aria-label="Toggle form view mode"
              type="checkbox"
              checked={isView}
              onChange={(event) => setIsView(event.target.checked)}
            />
            <span>View mode</span>
          </label>
          <span className={styles.modeHint}>
            {isView ? "Viewing formatted values" : "Editing form values"}
          </span>
        </div>
        <PolyForm
          cards={cards}
          control={form.control}
          errors={form.formState.errors}
          values={values}
          isView={isView}
          lazyOptions={lazyOptions}
          setValue={form.setValue}
          trigger={form.trigger}
        />
        <div className={styles.actions}>
          <PolyFormTestFillButton
            onFill={async () => {
              const result = await fillDemoFormData({
                cards,
                values: form.getValues(),
                setValue: form.setValue,
                trigger: form.trigger,
                onLazyOption: (name, option) =>
                  setLazyOptions((current) => ({ ...current, [name]: option })),
              });
              const skippedMessage = result.skipped ? "; skipped " + result.skipped : "";
              return `Filled ${result.filled} fields${skippedMessage}.`;
            }}
          />
          <PolyFormButton type="submit">Submit</PolyFormButton>
        </div>
      </form>
      {submittedValues && (
        <section className={styles.submitted} aria-live="polite">
          <h3>Submitted form values</h3>
          <pre>{JSON.stringify(submittedValues, null, 2)}</pre>
        </section>
      )}
    </div>
  );
}
