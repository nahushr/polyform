import { useState } from "react";
import {
  FieldType,
  PolyForm,
  PolyFormIcon,
  PolyFormText,
  type DateRangeValue,
  type FieldConfig,
  type FormCardConfig,
  type PolyFormFieldComponentProps,
} from "@simplishelf/polyform";
import currencyData from "@simplishelf/polyform/data/currencies.json";
import leadStatuses from "@simplishelf/polyform/data/lead-statuses.json";
import leadSources from "@simplishelf/polyform/data/lead-sources.json";
import productTags from "@simplishelf/polyform/data/product-tags.json";
import contactMethods from "@simplishelf/polyform/data/contact-methods.json";
import projectMetadataOptions from "@simplishelf/polyform/data/project-metadata-options.json";
import styles from "../styles/ConsolidatedFormDemo.module.scss";

const currencyOptions = currencyData.map((currency) => ({
  value: currency.code,
  code: currency.code,
  name: currency.name,
  symbol: currency.symbol,
  flag: currency.flag,
  label: `${currency.symbol} - ${currency.name} (${currency.code})`,
}));

interface ConsolidatedFormValues {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  website: string;
  companySize: number;
  status: string;
  source: string;
  interests: string[];
  contactMethod: string;
  receiveUpdates: boolean;
  followUpDate: Date | string;
  availability: DateRangeValue;
  appointmentTime: Date;
  budgetCurrency: string;
  leadScore: number;
  qualification: number;
  brandColor: string;
  customFields: Array<{ key: string; value: string }>;
  notes: string;
  campaignImages: Record<string, string>;
  supportingFiles: File[];
  integrationExample: string;
  customCodeExample: string;
  address: {
    streetAddress: string;
    streetAddress2: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    addressType: string;
    nameOnAddress: string;
    emailOnAddress: string;
    phoneOnAddress: string;
  };
}

const addDays = (days: number): Date => {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return date;
};

const CustomCodeField = ({
  value,
  onChange,
  label,
  disabled,
  required,
}: PolyFormFieldComponentProps<ConsolidatedFormValues>): JSX.Element => (
  <div className={styles.customCodeField}>
    <PolyFormText variant="fieldLabel" component="div" required={required}>
      {label}
    </PolyFormText>
    <textarea
      className={styles.customCodeTextarea}
      value={typeof value === "string" ? value : ""}
      onChange={(event) => onChange(event.currentTarget.value)}
      disabled={disabled}
      spellCheck={false}
      aria-label={label ?? "Custom code input"}
    />
    <PolyFormText variant="secondary" className={styles.customCodeHint}>
      This custom component replaces the Code field renderer.
    </PolyFormText>
  </div>
);

type FieldValueChangeHandler = (
  name: keyof ConsolidatedFormValues,
) => (nextValue: unknown) => void;

const getRawFieldValue = (nextValue: unknown): unknown => {
  if (typeof nextValue !== "object" || nextValue === null || !("target" in nextValue)) {
    return nextValue;
  }
  const target = (nextValue as { target?: unknown }).target;
  if (typeof target !== "object" || target === null || !("value" in target)) {
    return nextValue;
  }
  return (target as { value: unknown }).value;
};

const updateFieldValue = (
  field: FormCardConfig<ConsolidatedFormValues>["sections"][number]["fields"][number],
  name: keyof ConsolidatedFormValues,
  value: unknown,
): typeof field => {
  if (field.type === FieldType.Custom && "id" in field) return field;
  if ("stateBinding" in field && field.stateBinding === "react-hook-form") return field;
  const controlledField = field as FieldConfig<ConsolidatedFormValues>;
  return String(controlledField.name) === name ? { ...controlledField, value } : controlledField;
};

const updateCardTemplate = (
  cards: FormCardConfig<ConsolidatedFormValues>[],
  name: keyof ConsolidatedFormValues,
  value: unknown,
): FormCardConfig<ConsolidatedFormValues>[] =>
  cards.map((card) => ({
    ...card,
    sections: card.sections.map((section) => ({
      ...section,
      fields: section.fields.map((field) => updateFieldValue(field, name, value)),
    })),
  }));

const createInitialCardTemplate = (
  setValues: FieldValueChangeHandler,
): FormCardConfig<ConsolidatedFormValues>[] => [
  {
    id: "consolidated-intake",
    header: (
      <span className={styles.masterHeading}>
        <PolyFormIcon name="Inventory2Outlined" size={16} className={styles.masterIcon} />
        <span>Lead and project intake</span>
      </span>
    ),
    subtitle: "A single form card combining reusable controls for a complete intake workflow.",
    className: styles.masterCard,
    titleClassName: styles.masterCardTitle,
    subtitleClassName: styles.masterCardSubtitle,
    sections: [
      {
        fields: [
          { name: "firstName", label: "First name", type: FieldType.Text, value: "Avery", onChange: setValues("firstName"), required: true, placeholder: "Avery", gridSize: { xs: 12, sm: 6 } },
          { name: "lastName", label: "Last name", type: FieldType.Text, value: "Morgan", onChange: setValues("lastName"), required: true, placeholder: "Morgan", gridSize: { xs: 12, sm: 6 } },
          { name: "email", label: "Email", type: FieldType.Email, value: "avery.morgan@northstar.example", onChange: setValues("email"), required: true, placeholder: "avery@northstar.example", gridSize: { xs: 12, sm: 6 } },
          { name: "phone", label: "Phone", type: FieldType.Phone, value: "+14155552671", onChange: setValues("phone"), placeholder: "(415) 555-0123", gridSize: { xs: 12, sm: 6 } },
          { name: "website", label: "Website", type: FieldType.Url, value: "https://northstar.example", onChange: setValues("website"), placeholder: "https://example.com", gridSize: { xs: 12, sm: 6 } },
          { name: "companySize", label: "Team size", type: FieldType.Number, value: 48, onChange: setValues("companySize"), placeholder: "Number of people", unit: " people", gridSize: { xs: 12, sm: 6 } },
          {
            name: "status",
            label: "Status",
            type: FieldType.Select,
            value: "qualified",
            onChange: setValues("status"),
            options: leadStatuses,
            gridSize: { xs: 12, sm: 6 },
          },
          {
            name: "source",
            label: "Lead source",
            type: FieldType.Autocomplete,
            value: "referral",
            onChange: setValues("source"),
            options: leadSources,
            placeholder: "Search sources",
            gridSize: { xs: 12, sm: 6 },
          },
          {
            name: "budgetCurrency",
            label: "Preferred currency",
            type: FieldType.Currency,
            value: "USD",
            onChange: setValues("budgetCurrency"),
            currencyOptions,
            gridSize: { xs: 12, sm: 6 },
          },
        ],
      },
      {
        fields: [
          {
            name: "interests",
            label: "Product tags",
            type: FieldType.MultiSelect,
            value: ["featured", "bestseller"],
            onChange: setValues("interests"),
            options: productTags,
            placeholder: "Choose areas",
            gridSize: { xs: 12, sm: 6 },
          },
          {
            name: "contactMethod",
            label: "Preferred contact",
            type: FieldType.RadioGroup,
            value: "email",
            onChange: setValues("contactMethod"),
            row: true,
            options: contactMethods,
            gridSize: { xs: 12, sm: 6 },
          },
          {
            name: "receiveUpdates",
            label: "Receive product updates",
            type: FieldType.Switch,
            value: true,
            onChange: setValues("receiveUpdates"),
            switchLabel: "Keep me informed about relevant updates",
            compact: true,
            gridSize: { xs: 12, sm: 6 },
          },
          {
            name: "followUpDate",
            label: "Follow-up date",
            type: FieldType.Date,
            value: addDays(3),
            onChange: setValues("followUpDate"),
            gridSize: { xs: 12, sm: 6 },
          },
          {
            name: "availability",
            label: "Availability window",
            type: FieldType.DateRange,
            value: { start: addDays(5), end: addDays(12) },
            onChange: setValues("availability"),
            gridSize: { xs: 12, sm: 6 },
          },
          {
            name: "appointmentTime",
            label: "Best time to meet",
            type: FieldType.Time,
            value: new Date(new Date().setHours(10, 30, 0, 0)),
            onChange: setValues("appointmentTime"),
            gridSize: { xs: 12, sm: 6 },
          },
          {
            name: "leadScore",
            label: "Lead score",
            type: FieldType.Slider,
            value: 75,
            onChange: setValues("leadScore"),
            sliderMin: 0,
            sliderMax: 100,
            sliderStep: 5,
            sliderUnit: "%",
            gridSize: { xs: 12, sm: 6 },
          },
          {
            name: "qualification",
            label: "Qualification rating",
            type: FieldType.Rating,
            value: 4,
            onChange: setValues("qualification"),
            ratingMax: 5,
            gridSize: { xs: 12, sm: 6 },
          },
          {
            name: "brandColor",
            label: "Brand color",
            type: FieldType.Color,
            value: "#138A76",
            onChange: setValues("brandColor"),
            gridSize: { xs: 12, sm: 6 },
          },
        ],
      },
      {
        fields: [
          {
            name: "notes",
            label: "Project notes",
            type: FieldType.Textarea,
            value: "Looking for a shared intake workflow and a lightweight integration rollout.",
            onChange: setValues("notes"),
            rows: 3,
            placeholder: "Share context for the team...",
            gridSize: { xs: 12, sm: 12 },
          },
          {
            name: "customFields",
            label: "Project metadata",
            type: FieldType.KeyValueSelect,
            value: [{ key: "team", value: "growth" }, { key: "region", value: "americas" }],
            onChange: setValues("customFields"),
            keyOptions: projectMetadataOptions.keys,
            valueOptionsByKey: projectMetadataOptions.valueOptionsByKey,
            gridSize: { xs: 12, sm: 12 },
          },
          {
            name: "campaignImages",
            label: "Campaign images",
            type: FieldType.MultipleImage,
            value: {},
            onChange: setValues("campaignImages"),
            maxFiles: 6,
            gridSize: { xs: 12, sm: 6 },
          },
          {
            name: "supportingFiles",
            label: "Supporting files",
            type: FieldType.MultipleFile,
            value: [],
            onChange: setValues("supportingFiles"),
            accept: ".pdf,.doc,.docx,.csv,.txt",
            maxFiles: 5,
            gridSize: { xs: 12, sm: 6 },
          },
          {
            name: "integrationExample",
            label: "Integration example",
            type: FieldType.Code,
            value: "SELECT id, email\nFROM leads\nWHERE status = 'qualified';",
            onChange: setValues("integrationExample"),
            codeLanguage: "sql",
            showLanguageSelector: true,
            gridSize: { xs: 12, sm: 12 },
          },
          {
            name: "customCodeExample",
            label: "Code field with a custom component",
            type: FieldType.Code,
            value: "const greeting = 'Hello from a custom field';\nconsole.log(greeting);",
            onChange: setValues("customCodeExample"),
            codeLanguage: "typescript",
            showLanguageSelector: true,
            component: CustomCodeField,
            gridSize: { xs: 12, sm: 12 },
          },
        ],
      },
      {
        fields: [
          {
            name: "address",
            label: "Address",
            type: FieldType.Address,
            value: {
              streetAddress: "1200 Market Street",
              streetAddress2: "Suite 400",
              city: "San Francisco",
              state: "California",
              postalCode: "94102",
              country: "United States",
              addressType: "Office",
              nameOnAddress: "Avery Morgan",
              emailOnAddress: "avery.morgan@northstar.example",
              phoneOnAddress: "+14155552671",
            },
            onChange: setValues("address"),
            gridSize: { xs: 12, sm: 12 },
          },
        ],
      },
    ],
  },
];

export function ConsolidatedFormDemo(): JSX.Element {
  const setValues: FieldValueChangeHandler = (name) => (nextValue: unknown): void => {
    const rawValue = getRawFieldValue(nextValue);
    const value = name === "companySize" && rawValue !== "" ? Number(rawValue) : rawValue;

    setCardTemplate((currentCards) => updateCardTemplate(currentCards, name, value));
  };
  const [cardTemplate, setCardTemplate] = useState<FormCardConfig<ConsolidatedFormValues>[]>(
    () => createInitialCardTemplate(setValues),
  );

  return (
    <div className={styles.root}>
      <PolyForm
        cards={cardTemplate}
        className={styles.polyForm}
      />
    </div>
  );
}
