import type {
  FieldValues,
  Path,
  PathValue,
  UseFormSetValue,
  UseFormTrigger,
} from "react-hook-form";
import { get } from "react-hook-form";

import {
  FieldType,
  type CurrencyOption,
  type DateRangeValue,
  type DateTimeValue,
  type FieldOption,
  type PolyFormFieldConfig,
  type FormCardConfig,
  type LazyOption,
} from "@simplishelf/polyform";

export interface FillDemoFormDataResult {
  filled: number;
  skipped: number;
  message?: string;
}

const SKIP = Symbol("skip-test-value");
const names = ["Avery", "Jordan", "Morgan", "Riley"];
const surnames = ["Morgan", "Lee", "Patel", "Chen"];
const companies = ["Northstar Labs", "Juniper Works", "Brightline Studio"];
const demoLocations: Record<string, Record<string, string[]>> = {
  "United States": {
    California: ["San Francisco", "Los Angeles", "San Diego"],
    "New York": ["New York City", "Buffalo", "Albany"],
    Texas: ["Austin", "Dallas", "Houston"],
  },
  India: {
    Maharashtra: ["Mumbai", "Pune", "Nagpur"],
    Delhi: ["New Delhi"],
  },
  "United Kingdom": {
    England: ["London", "Manchester", "Bristol"],
  },
};

const randomFraction = (): number => {
  const cryptoApi = globalThis.crypto;
  if (!cryptoApi?.getRandomValues) return 0;

  const value = new Uint32Array(1);
  cryptoApi.getRandomValues(value);
  return (value[0] ?? 0) / (2 ** 32);
};

const sample = <T,>(items: readonly T[]): T | undefined =>
  items.length ? items[Math.floor(randomFraction() * items.length)] : undefined;

const getFieldKey = (field: PolyFormFieldConfig<FieldValues>): string =>
  String(field.name).split(".").pop()?.toLowerCase() ?? "field";

const getIdentity = (): { firstName: string; lastName: string; suffix: number } => ({
  firstName: sample(names) ?? "Avery",
  lastName: sample(surnames) ?? "Morgan",
  suffix: Math.floor(100 + randomFraction() * 900),
});

const getEmail = (firstName: string, lastName: string, suffix: number): string =>
  `${firstName.toLowerCase()}.${lastName.toLowerCase()}.${suffix}@example.com`;

const makeSvgDataUrl = (title: string): string => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="300" viewBox="0 0 480 300"><rect width="480" height="300" fill="#3957d7"/><circle cx="390" cy="76" r="38" fill="#ffffff" fill-opacity=".65"/><text x="32" y="246" fill="#ffffff" font-family="Arial,sans-serif" font-size="28" font-weight="700">${title}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

const makeSampleFile = (name: string, type: string, content: string): File | undefined => {
  if (typeof File === "undefined") return undefined;
  return new File([content], name, { type, lastModified: Date.now() });
};

const getTextValue = (
  field: PolyFormFieldConfig<FieldValues>,
  identity: ReturnType<typeof getIdentity>,
): string => {
  const key = getFieldKey(field);
  const email = getEmail(identity.firstName, identity.lastName, identity.suffix);

  if (["firstname", "givenname"].includes(key)) return identity.firstName;
  if (["lastname", "familyname", "surname"].includes(key)) return identity.lastName;
  if (["email", "loginname", "username"].includes(key)) return email;
  if (["promocode", "couponcode"].includes(key)) return `DEMO${identity.suffix}`;
  if (["phone", "fax", "phoneonaddress"].includes(key)) return "+14155552671";
  if (["website", "url"].includes(key)) return "https://example.com";
  if (["company", "organization"].includes(key)) return sample(companies) ?? companies[0];
  if (["title", "jobtitle"].includes(key)) return "Product Manager";
  if (["annualrevenue", "revenue"].includes(key)) return "$1M–$5M";
  if (["notes", "description", "message"].includes(key)) {
    return `Demo record ${identity.suffix}: interested in a product walkthrough and follow-up next week.`;
  }
  if (["streetaddress", "addressline1", "street"].includes(key)) {
    return `${identity.suffix} Market Street`;
  }
  if (["streetaddress2", "addressline2"].includes(key)) return "Suite 240";
  if (["postalcode", "zipcode", "zip"].includes(key)) return "94103";
  if (["nameonaddress"].includes(key)) return `${identity.firstName} ${identity.lastName}`;
  if (["emailonaddress"].includes(key)) return email;

  // Placeholders are instructions for the user, not valid sample values. Using
  // them as data can leave required fields containing example text (for example,
  // "e.g., Sales Team, Marketing Department") and make the generated form
  // impossible to submit reliably.
  return `Demo ${field.label || key} ${identity.suffix}`;
};

const pickOption = (options: readonly FieldOption[]): FieldOption | undefined =>
  sample(options);

const addDays = (date: Date, days: number): Date => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

const fitDate = (date: Date, minDate?: Date, maxDate?: Date): Date => {
  const min = minDate && !Number.isNaN(minDate.getTime()) ? minDate : undefined;
  const max = maxDate && !Number.isNaN(maxDate.getTime()) ? maxDate : undefined;
  if (min && max && min > max) return new Date(max);
  if (min && date < min) return new Date(min);
  if (max && date > max) return new Date(max);
  return date;
};

const roundToStep = (value: number, min: number, step?: number | null): number => {
  if (!step || step <= 0) return value;
  return min + Math.round((value - min) / step) * step;
};

const getCurrency = (options?: CurrencyOption[]): string =>
  sample(options?.map(({ value }) => value) ?? []) ?? "USD";

const getSelectableKeyValue = (
  field: PolyFormFieldConfig<FieldValues>,
): Array<{ key: string; value: string }> | typeof SKIP => {
  const keyOptions = field.keyOptions ?? [];
  const firstKey = sample(keyOptions);
  if (!firstKey) return SKIP;

  const valueOptions =
    field.valueOptionsByKey?.[String(firstKey.value)] ?? field.valueOptions ?? [];
  const firstValue = sample(valueOptions);
  if (!firstValue) return SKIP;

  return [{ key: String(firstKey.value), value: String(firstValue.value) }];
};

const normalizeCountryName = (country: string): string => {
  const aliases: Record<string, string> = {
    us: "United States",
    usa: "United States",
    "united states of america": "United States",
    in: "India",
    uk: "United Kingdom",
    gb: "United Kingdom",
  };
  return aliases[country.trim().toLowerCase()] ?? country.trim();
};

const chooseAddressCountry = (
  field: PolyFormFieldConfig<FieldValues>,
): string => {
  const restricted = (field.allowedCountries ?? []).map(normalizeCountryName);
  const candidates = (restricted.length ? restricted : ["United States", "India"])
    .filter((country) => country in demoLocations);
  if (restricted.length && !candidates.length) {
    throw new Error("No allowed country is available in the example address data.");
  }
  return candidates.includes("United States") ? "United States" : candidates[0] ?? "India";
};

const chooseAddressState = (
  field: PolyFormFieldConfig<FieldValues>,
  country: string,
): string => {
  const preferredState = country === "India" ? "Maharashtra" : "California";
  const datasetStates = Object.keys(demoLocations[country] ?? {});
  const configuredStates = field.states ?? [];
  const states = configuredStates.length
    ? configuredStates.filter((state) => datasetStates.includes(state))
    : datasetStates;
  if (!states.length) throw new Error("No configured state is available in the example address data.");
  return states.includes(preferredState) ? preferredState : states[0] ?? "";
};

const chooseAddressCity = (
  field: PolyFormFieldConfig<FieldValues>,
  country: string,
  state: string,
): string => {
  const preferredCity = country === "India" ? "Mumbai" : "San Francisco";
  const datasetCities = demoLocations[country]?.[state] ?? [];
  const configuredCities = field.cities ?? [];
  const cities = configuredCities.length
    ? configuredCities.filter((city) => datasetCities.includes(city))
    : datasetCities;
  if (!cities.length) throw new Error("No configured city is available in the example address data.");
  return cities.includes(preferredCity) ? preferredCity : cities[0] ?? "";
};

const getAddressTestValue = (
  field: PolyFormFieldConfig<FieldValues>,
  identity: ReturnType<typeof getIdentity>,
): Record<string, string> => {
  const country = chooseAddressCountry(field);
  const state = chooseAddressState(field, country);
  const city = chooseAddressCity(field, country, state);
  return {
    streetAddress: `${identity.suffix} Market Street`,
    streetAddress2: "Suite 240",
    streetAddress3: "",
    city,
    state,
    postalCode: country === "India" ? "400001" : "94103",
    country,
    addressType: "OFFICE",
    nameOnAddress: `${identity.firstName} ${identity.lastName}`,
    emailOnAddress: getEmail(identity.firstName, identity.lastName, identity.suffix),
    phoneOnAddress: "+14155552671",
  };
};

const getLazyOptionTestValue = async (
  field: PolyFormFieldConfig<FieldValues>,
): Promise<unknown> => {
  if (!field.fetchOptions) return SKIP;
  try {
    const result = await field.fetchOptions("", 0, field.lazyPageSize ?? 10);
    const validOptions = Array.isArray(result.options)
      ? result.options.filter((option) =>
          option != null &&
          (typeof option.value === "string" || typeof option.value === "number") &&
          String(option.value).length > 0 &&
          typeof option.label === "string" &&
          option.label.trim().length > 0,
        )
      : [];
    return sample(validOptions) ?? SKIP;
  } catch {
    return SKIP;
  }
};

const getCustomTestValue = async (
  field: PolyFormFieldConfig<FieldValues>,
): Promise<unknown> => {
  try {
    return (await field.testValue?.()) ?? SKIP;
  } catch {
    return SKIP;
  }
};

const getCodeTestValue = (
  language: string | undefined,
  identity: ReturnType<typeof getIdentity>,
): string => {
  const email = getEmail(identity.firstName, identity.lastName, identity.suffix);
  switch (language) {
    case "sql": return "SELECT id, email\nFROM leads\nWHERE status = 'qualified';";
    case "python": return `def greet(name):\n    return f"Hello, {name}!"\n\nprint(greet("${identity.firstName}"))`;
    case "json": return JSON.stringify({ name: identity.firstName, email }, null, 2);
    case "html": return `<section><h1>Hello, ${identity.firstName}</h1></section>`;
    case "css": return ".profile {\n  color: #3957d7;\n}";
    default: return `const lead = { name: "${identity.firstName}", email: "${email}" };`;
  }
};

const getTextLikeTestValue = (
  type: FieldType,
  field: PolyFormFieldConfig<FieldValues>,
  identity: ReturnType<typeof getIdentity>,
): unknown => {
  if (type === FieldType.Email) return getEmail(identity.firstName, identity.lastName, identity.suffix);
  if (type === FieldType.Phone) return "+14155552671";
  if (type === FieldType.Password) return `Demo!${identity.suffix}Poly`;
  if (type === FieldType.Number) return 42;
  if (type === FieldType.RichText) {
    return `<p>${identity.firstName} is interested in a product walkthrough and a follow-up next week.</p>`;
  }
  if (type === FieldType.Code) return getCodeTestValue(field.codeLanguage, identity);
  if (type === FieldType.EmojiText) return `Thanks for reaching out, ${identity.firstName}! 👋`;
  if (type === FieldType.Textarea) {
    return `Demo record ${identity.suffix}: follow up about a product walkthrough next week.`;
  }
  return getTextValue(field, identity);
};

const getDateTestValue = (
  type: FieldType,
  field: PolyFormFieldConfig<FieldValues>,
  today: Date,
  currentValue: unknown,
): unknown => {
  if (type === FieldType.Date) {
    const value = fitDate(addDays(today, 1), field.minDate, field.maxDate);
      return typeof currentValue === "string" ? formatLocalDate(value) : value;
  }
  if (type === FieldType.DateRange) {
    const start = fitDate(addDays(today, 1), field.minDate, field.maxDate);
    const end = fitDate(addDays(start, 4), field.minDate, field.maxDate);
    return { start, end } satisfies DateRangeValue;
  }
  if (type === FieldType.Time) {
    const time = new Date(today);
    time.setHours(10, 30, 0, 0);
    return fitDate(time, field.minTime, field.maxTime);
  }
  return {
    dateTime: fitDate(addDays(today, 1), field.minDateTime, field.maxDateTime),
    timezone: "America/New_York",
  } satisfies DateTimeValue;
};

const getImageTestValue = (
  type: FieldType,
  field: PolyFormFieldConfig<FieldValues>,
  identity: ReturnType<typeof getIdentity>,
): unknown => {
  if (type === FieldType.Image) return makeSvgDataUrl(identity.firstName);
  const count = Math.min(2, field.maxFiles ?? 10);
  return Object.fromEntries(
    Array.from({ length: count }, (_, index) => [
      `demo-image-${index + 1}.svg`,
      makeSvgDataUrl(index === 0 ? "Campaign" : "Team"),
    ]),
  );
};

const getMultipleFileTestValue = (
  field: PolyFormFieldConfig<FieldValues>,
  identity: ReturnType<typeof getIdentity>,
): File[] => {
  const files = [
    makeSampleFile(
      "demo-lead.txt",
      "text/plain",
      `Demo record ${identity.suffix} for ${identity.firstName} ${identity.lastName}.`,
    ),
    makeSampleFile("product-overview.csv", "text/csv", "feature,status\nReusable fields,ready\n"),
  ].filter((file): file is File => Boolean(file));
  return files.slice(0, field.maxFiles ?? 10);
};

const getSliderTestValue = (
  type: FieldType,
  field: PolyFormFieldConfig<FieldValues>,
): number | number[] => {
  const min = field.sliderMin ?? 0;
  const max = field.sliderMax ?? 100;
  if (type === FieldType.Slider) {
    return roundToStep(min + (max - min) * 0.65, min, field.sliderStep);
  }
  return [
    roundToStep(min + (max - min) * 0.25, min, field.sliderStep),
    roundToStep(min + (max - min) * 0.75, min, field.sliderStep),
  ];
};

const getSafeAddressTestValue = (
  field: PolyFormFieldConfig<FieldValues>,
  identity: ReturnType<typeof getIdentity>,
): unknown => {
  try {
    return getAddressTestValue(field, identity);
  } catch {
    return SKIP;
  }
};

const getTestValue = async (
  field: PolyFormFieldConfig<FieldValues>,
  identity: ReturnType<typeof getIdentity>,
  currentValue: unknown,
): Promise<unknown> => {
  const type = field.type ?? FieldType.Text;
  const today = new Date();

  // Resolve lazy/server-side dropdowns from their own data source. Never invent IDs.
  if (type === FieldType.LazyAutocomplete) return getLazyOptionTestValue(field);
  if (field.testValue) return getCustomTestValue(field);

  switch (type) {
    case FieldType.Text:
    case FieldType.Email:
    case FieldType.Url:
    case FieldType.Phone:
    case FieldType.Password:
    case FieldType.Number:
    case FieldType.Textarea:
    case FieldType.RichText:
    case FieldType.Code:
    case FieldType.EmojiText:
      return getTextLikeTestValue(type, field, identity);
    case FieldType.Date:
    case FieldType.DateRange:
    case FieldType.Time:
    case FieldType.DateTime:
      return getDateTestValue(type, field, today, currentValue);
    case FieldType.Select:
    case FieldType.Autocomplete:
    case FieldType.RadioGroup: {
      const option = pickOption(field.options ?? []);
      return option?.value ?? SKIP;
    }
    case FieldType.Currency:
      return getCurrency(field.currencyOptions);
    case FieldType.Color:
      return sample(["#3957D7", "#10A99A", "#805AD5", "#E77A7A"]);
    case FieldType.Image:
    case FieldType.MultipleImage: {
      return getImageTestValue(type, field, identity);
    }
    case FieldType.MultipleFile:
      return getMultipleFileTestValue(field, identity);
    case FieldType.Checkbox:
    case FieldType.Switch:
    case FieldType.Radio:
      return true;
    case FieldType.MultiCheckbox:
    case FieldType.MultiSelect: {
      const values = (field.options ?? []).slice(0, 2).map((option) => option.value);
      return values.length ? values : SKIP;
    }
    case FieldType.Slider:
    case FieldType.RangeSlider:
      return getSliderTestValue(type, field);
    case FieldType.Rating: {
      const max = field.ratingMax ?? 5;
      const precision = field.ratingPrecision ?? 1;
      return Math.min(max, Math.max(precision, Math.round((max * 0.9) / precision) * precision));
    }
    case FieldType.KeyValue:
      return [
        { key: "environment", value: "demo" },
        { key: "retryLimit", value: "3" },
      ];
    case FieldType.KeyValueSelect:
      return getSelectableKeyValue(field);
    case FieldType.Address:
      return getSafeAddressTestValue(field, identity);
    default:
      // Keep custom text-like controls useful when they introduce a new field type.
      return getTextValue(field, identity);
  }
};

export interface FillDemoFormDataOptions<TFieldValues extends FieldValues> {
  cards: Array<FormCardConfig<TFieldValues>>;
  values?: TFieldValues;
  setValue?: UseFormSetValue<TFieldValues>;
  trigger?: UseFormTrigger<TFieldValues>;
  disabled?: boolean;
  isView?: boolean;
  onLazyOption?: (name: string, option: LazyOption) => void;
}

const formatLocalDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const getControlledChange = <TFieldValues extends FieldValues>(
  field: PolyFormFieldConfig<TFieldValues>,
): ((value: unknown) => void) | undefined => {
  if (!("value" in field) || typeof field.onChange !== "function") return undefined;
  return field.onChange as (value: unknown) => void;
};

interface ApplyDemoFieldOptions<TFieldValues extends FieldValues> {
  field: PolyFormFieldConfig<TFieldValues>;
  value: unknown | typeof SKIP;
  setValue?: UseFormSetValue<TFieldValues>;
  disabled: boolean;
  isView: boolean;
  onLazyOption?: (name: string, option: LazyOption) => void;
}

const shouldSkipDemoField = <TFieldValues extends FieldValues>(
  field: PolyFormFieldConfig<TFieldValues>,
  value: unknown | typeof SKIP,
  setter: UseFormSetValue<TFieldValues> | undefined,
  controlledChange: ((value: unknown) => void) | undefined,
  disabled: boolean,
  isView: boolean,
): boolean =>
  value === SKIP ||
  disabled ||
  isView ||
  Boolean(field.disabled) ||
  (!setter && !controlledChange);

const applyDemoFieldValue = <TFieldValues extends FieldValues>({
  field,
  value,
  setValue,
  disabled,
  isView,
  onLazyOption,
}: ApplyDemoFieldOptions<TFieldValues>): boolean => {
  const setter = field.setValue ?? setValue;
  const controlledChange = getControlledChange(field);
  if (shouldSkipDemoField(field, value, setter, controlledChange, disabled, isView)) return false;

  let nextValue = value;
  if (field.type === FieldType.LazyAutocomplete && typeof value === "object" && value) {
    const option = value as LazyOption;
    onLazyOption?.(String(field.name), option);
    nextValue = option.value;
  } else {
    if (field.type === FieldType.Address && typeof value === "object" && value) {
      const address = value as { state?: string };
      if (address.state) field.onStateChange?.(address.state);
    }
    if (field.type === FieldType.Image && typeof value === "string") {
      field.onImageChange?.(value);
    }
  }

  if (setter) {
    setter(
      field.name,
      nextValue as PathValue<TFieldValues, Path<TFieldValues>>,
      { shouldDirty: true, shouldTouch: true, shouldValidate: true },
    );
  } else {
    controlledChange?.(nextValue);
  }
  return true;
};

export const fillDemoFormData = async <
  TFieldValues extends FieldValues,
>({
  cards,
  values,
  setValue,
  trigger,
  disabled = false,
  isView = false,
  onLazyOption,
}: FillDemoFormDataOptions<TFieldValues>): Promise<FillDemoFormDataResult> => {
  const fields = cards.flatMap((card) =>
    card.sections.flatMap((section) =>
      section.fields.filter(
        (field): field is PolyFormFieldConfig<TFieldValues> =>
          !("type" in field && field.type === FieldType.Custom && "id" in field),
      ),
    ),
  );
  if (
    fields.length > 0 &&
    !setValue &&
    fields.every((field) =>
      !field.setValue && !("value" in field && typeof field.onChange === "function"),
    )
  ) {
    return {
      filled: 0,
      skipped: fields.length,
      message: "Pass setValue to PolyForm to enable test data filling.",
    };
  }

  const identity = getIdentity();
  const prepared = await Promise.all(
    fields.map(async (field) => ({
      field,
      value: await getTestValue(
        field as unknown as PolyFormFieldConfig<FieldValues>,
        identity,
        get(values, field.name),
      ),
    })),
  );

  let filled = 0;
  let skipped = 0;
  const changedNames: Path<TFieldValues>[] = [];

  prepared.forEach(({ field, value }) => {
    const applied = applyDemoFieldValue({
      field,
      value,
      setValue,
      disabled,
      isView,
      onLazyOption,
    });
    if (!applied) {
      skipped += 1;
      return;
    }
    changedNames.push(field.name);
    filled += 1;
  });

  if (trigger && changedNames.length) await trigger(changedNames);
  return { filled, skipped };
};
