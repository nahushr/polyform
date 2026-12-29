import { useState } from "react";
import { useForm } from "react-hook-form";
import AppsOutlinedIcon from "@mui/icons-material/AppsOutlined";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import CheckBoxOutlinedIcon from "@mui/icons-material/CheckBoxOutlined";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import DataObjectOutlinedIcon from "@mui/icons-material/DataObjectOutlined";
import FormatSizeOutlinedIcon from "@mui/icons-material/FormatSizeOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import InterestsOutlinedIcon from "@mui/icons-material/InterestsOutlined";
import PaletteOutlinedIcon from "@mui/icons-material/PaletteOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import AttachMoneyOutlinedIcon from "@mui/icons-material/AttachMoneyOutlined";
import SmartButtonOutlinedIcon from "@mui/icons-material/SmartButtonOutlined";
import SentimentSatisfiedAltOutlinedIcon from "@mui/icons-material/SentimentSatisfiedAltOutlined";
import TextFieldsOutlinedIcon from "@mui/icons-material/TextFieldsOutlined";
import TableChartOutlinedIcon from "@mui/icons-material/TableChartOutlined";
import TuneOutlinedIcon from "@mui/icons-material/TuneOutlined";
import {
  AndOrFilterBuilder,
  buildFilterSql,
  AddressFormController,
  AutocompleteInput,
  CheckboxGroupInput,
  CheckboxInput,
  ChoiceChipGroupInput,
  CodeEditorInput,
  ColorPickerInput,
  CreditCardPaymentForm,
  CurrencyInput,
  CurrencyNumberInput,
  DatePickerInput,
  DateRangePickerInput,
  DateTimePickerInput,
  EmojiPickerInput,
  EmojiTextInput,
  EmailTemplateSidebarNavigation,
  ExpressCheckout,
  FeatureSidebarNavigation,
  FileUploadCards,
  GroupedCheckboxList,
  GroupedChoiceListInput,
  GroupedToggleSwitch,
  IconPicker,
  ImageSlotsUpload,
  KeyValueInput,
  KeyValueSelectInput,
  LazyAutocompleteInput,
  LogoButtonGrid,
  LogoUploadInput,
  MultiSelectInput,
  HorizontalTabsNavigation,
  MultipleFileUploadInput,
  MultipleImageUploadInput,
  NavTabButtons,
  NotesField,
  NumberStepperInput,
  OpsChip,
  OpsModal,
  OpsModalContent,
  PaginationComponent,
  PasswordInput,
  PhoneInput,
  PolyForm,
  PolyFormNavigation,
  PolyFormButton,
  PolyFormTestFillButton,
  PolyFormText,
  POLYFORM_FONT_FAMILIES,
  RadioGroupInput,
  RadioInput,
  RatingInput,
  RichTextEditor,
  SavedViewsNavigation,
  SearchBarField,
  SearchInput,
  SegmentedTabsInput,
  SelectInput,
  SliderInput,
  TextFieldInput,
  TimePickerInput,
  WebsiteProjectSidebarNavigation,
  ToastContainer,
  toast,
  FieldType,
  type AddressableFormValues,
  type CreditCardPaymentFormValue,
  type DateRangeValue,
  type DateTimeValue,
  type FilterSqlColumn,
  type FilterSqlJoin,
  type FilterSqlSource,
  type ExpressCheckoutSavedPaymentMethod,
  type KeyValueEntry,
  type LazyFetchResult,
  type LazyOption,
  type LogoButtonItem,
  type NavTabItem,
  type PolyFormFilterField,
  type PolyFormFilterModel,
  type PolyFormSavedView,
  type UploadedFileCardItem,
  type FormCardConfig,
  type HorizontalTabsNavigationItem,
  type WebsiteProjectSidebarNavigationData,
} from "@simplishelf/polyform";
import type { ShowcaseSection } from "./components/PolyFormShowcaseShell";
import { ButtonsShowcase } from "./components/ButtonsShowcase";
import { RawJsonDataViewer } from "./components/RawJsonDataViewer";
import savedViewsDemoStyles from "./components/SavedViewsDemo.module.scss";
import { fillDemoFormData } from "./utils/fillDemoFormData";
import formWorkflowStyles from "./components/FormWorkflowDemo.module.scss";
import navigationDemoStyles from "./components/NavigationDemo.module.scss";

const loadEmojiData = (): Promise<unknown> =>
  import("../../../src/data/emoji-data.json").then((mod) => mod.default);

const loadCurrencyData = (): Promise<unknown> =>
  import("../../../src/data/currencies.json").then((mod) => mod.default);

const loadPhoneCountriesData = (): Promise<unknown> =>
  import("../../../src/data/phone-countries.json").then((mod) => mod.default);

const loadCountriesWithFlagsData = (): Promise<unknown> =>
  import("../../../src/data/countries-with-flags.json").then((mod) => mod.default);

const loadCountryStatesMapData = (): Promise<unknown> =>
  import("../../../src/data/country-states-map.json").then((mod) => mod.default);

const loadCountryStateCitiesMapData = (): Promise<unknown> =>
  import("../../../src/data/country-state-cities-map.json").then((mod) => mod.default);

const loadZipcodesPreviewData = (): Promise<unknown> =>
  import("../../../src/data/country-state-city-zipcodes-preview.json").then((mod) => mod.default);

const loadLeadStatusesData = (): Promise<unknown> =>
  import("../../../src/data/lead-statuses.json").then((mod) => mod.default);

const loadProductTagsData = (): Promise<unknown> =>
  import("../../../src/data/product-tags.json").then((mod) => mod.default);

const loadGoogleCategoriesData = (): Promise<unknown> =>
  import("../../../src/data/google-product-categories.json").then((mod) => mod.default);

const loadTimezonesData = (): Promise<unknown> =>
  import("../../../src/data/timezones.json").then((mod) => mod.default);

const loadPaymentPlatformsData = (): Promise<unknown> =>
  import("../../../src/data/payment-platforms.json").then((mod) => mod.default);

const loadPackageTypesData = (): Promise<unknown> =>
  import("../../../src/data/package-types.json").then((mod) => mod.default);

const loadReturnRejectionReasonsData = (): Promise<unknown> =>
  import("../../../src/data/return-rejection-reasons.json").then((mod) => mod.default);

const loadOrderShipmentStatusesData = (): Promise<unknown> =>
  import("../../../src/data/order-shipment-statuses.json").then((mod) => mod.default);

const loadShippingCarriersData = (): Promise<unknown> =>
  import("../../../src/data/shipping-carriers.json").then((mod) => mod.default);

const loadIconsData = (): Promise<unknown> =>
  import("../../../src/data/icons.json").then((mod) => mod.default);

const loadCreditCardsData = (): Promise<unknown> =>
  import("../../../src/data/credit-cards.json").then((mod) => mod.default);

const loadFontFamiliesData = (): Promise<unknown> =>
  import("../../../src/data/font-families.json").then((mod) => mod.default);

function OpsChipDemo(): JSX.Element {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
      <OpsChip kind="status" value="processing" labels={{ processing: "Processing" }} tone="teal" />
      <OpsChip kind="count" value={18} countLabel="Products" tone="green" />
      <OpsChip
        kind="list"
        items={[{ id: "verified", label: "Verified", tone: "green" }, { id: "priority", label: "Priority", tone: "amber" }, { id: "web", label: "Website", tone: "blue" }]}
        maxItems={3}
      />
    </div>
  );
}

function OpsModalDemo(): JSX.Element {
  const [open, setOpen] = useState(false);
  return (
    <>
      <PolyFormButton onClick={() => setOpen(true)}>
        Open details modal
      </PolyFormButton>
      <OpsModal
        open={open}
        onClose={() => setOpen(false)}
        title="Shipment details"
        subtitle="Order ORD-2048 · carrier pickup scheduled"
        closeButtonLabel="Close shipment details"
        actions={<PolyFormButton onClick={() => setOpen(false)}>Done</PolyFormButton>}
      >
        <OpsModalContent>
          <p style={{ margin: 0 }}>Your shipment is packed and ready for pickup at the Northstar warehouse.</p>
        </OpsModalContent>
      </OpsModal>
    </>
  );
}

function PolyFormToastDemo(): JSX.Element {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
      <PolyFormButton onClick={() => toast.success("Changes saved successfully.")}>Success</PolyFormButton>
      <PolyFormButton variant="outlined" onClick={() => toast.info("A new shipment update is available.")}>Info</PolyFormButton>
      <ToastContainer closeButtonAriaLabel="Close notification" position="bottom-right" />
    </div>
  );
}

function MultiSelectDemo() {
  const [value, setValue] = useState<Array<string | number>>([
    "stripe",
    "razorpay",
    "paypal",
    "gpay",
  ]);
  return (
    <div style={{ maxWidth: 480 }}>
      <MultiSelectInput
        label="Payment gateways"
        placeholder="Select gateways..."
        options={[
          { value: "stripe", label: "Stripe" },
          { value: "razorpay", label: "Razorpay" },
          { value: "paypal", label: "PayPal" },
          { value: "gpay", label: "Google Pay" },
          { value: "applepay", label: "Apple Pay" },
          { value: "klarna", label: "Klarna" },
        ]}
        value={value}
        onChange={setValue}
      />
    </div>
  );
}

function SelectDemo() {
  const [status, setStatus] = useState("qualified");
  return (
    <div style={{ maxWidth: 360 }}>
      <SelectInput
        label="Lead status"
        options={[
          { value: "new", label: "New" },
          { value: "qualified", label: "Qualified" },
          { value: "proposal", label: "Proposal" },
          { value: "won", label: "Won" },
        ]}
        value={status}
        onChange={(event) => setStatus(String(event.target.value))}
      />
    </div>
  );
}

function IntroductionOverview(): JSX.Element {
  return (
    <div className="pf-intro-overview">
      <p className="pf-intro-lede">
        PolyForm is a reusable React and TypeScript library for forms and the
        controls around them. Describe a form with data, connect it to your
        state, and let the package render consistent controls across your app.
      </p>
      <div className="pf-intro-pillars">
        <article className="pf-intro-pillar">
          <span className="pf-intro-eyebrow">What it is</span>
          <h3>A shared form toolkit</h3>
          <p>
            Use <code>PolyForm</code> for config-driven forms, or import controls
            such as text fields, selectors, uploads, date pickers, buttons, and
            editors on their own.
          </p>
        </article>
        <article className="pf-intro-pillar">
          <span className="pf-intro-eyebrow">What it aims to solve</span>
          <h3>Repeated form work</h3>
          <p>
            Keep teams from rebuilding the same controls, validation wiring,
            responsive layouts, and view presentations in every project.
          </p>
        </article>
        <article className="pf-intro-pillar">
          <span className="pf-intro-eyebrow">How it helps</span>
          <h3>One consistent building block</h3>
          <p>
            Move common form behavior into reusable components while each app
            keeps ownership of its data, API calls, validation rules, and submit
            handling.
          </p>
        </article>
      </div>
    </div>
  );
}

function IntroductionSteps(): JSX.Element {
  return (
    <ol className="pf-intro-steps">
      <li>
        <span className="pf-intro-step-number">1</span>
        <div><strong>Install PolyForm</strong><p>Add the package and its React peer dependencies to your project.</p></div>
      </li>
      <li>
        <span className="pf-intro-step-number">2</span>
        <div><strong>Import the stylesheet</strong><p>Load <code>@simplishelf/polyform/style.css</code> once in your app entry.</p></div>
      </li>
      <li>
        <span className="pf-intro-step-number">3</span>
        <div><strong>Describe and connect your form</strong><p>Pass cards and fields to <code>PolyForm</code>, then connect your form state.</p></div>
      </li>
      <li>
        <span className="pf-intro-step-number">4</span>
        <div><strong>Use standalone controls when useful</strong><p>Import one component directly when you only need a specific control.</p></div>
      </li>
    </ol>
  );
}

interface ExampleFormValues {
  firstName: string;
  email: string;
  assignedAgentId: number;
  notes: string;
}

function ExampleFormDemo(): JSX.Element {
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
    <div className={formWorkflowStyles.root}>
      <form
        className={formWorkflowStyles.form}
        onSubmit={form.handleSubmit((nextValues) => setSubmittedValues(nextValues))}
      >
        <div className={formWorkflowStyles.modeRow}>
          <label className={formWorkflowStyles.modeToggle}>
            <input
              aria-label="Toggle form view mode"
              type="checkbox"
              checked={isView}
              onChange={(event) => setIsView(event.target.checked)}
            />
            <span>View mode</span>
          </label>
          <span className={formWorkflowStyles.modeHint}>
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
        <div className={formWorkflowStyles.actions}>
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
              const skippedMessage = result.skipped
                ? "; skipped " + result.skipped
                : "";
              return `Filled ${result.filled} fields${skippedMessage}.`;
            }}
          />
          <PolyFormButton type="submit">Submit</PolyFormButton>
        </div>
      </form>
      {submittedValues && (
        <section className={formWorkflowStyles.submitted} aria-live="polite">
          <h3>Submitted form values</h3>
          <pre>{JSON.stringify(submittedValues, null, 2)}</pre>
        </section>
      )}
    </div>
  );
}

function AutocompleteDemo() {
  const [country, setCountry] = useState("United States");
  return (
    <div style={{ maxWidth: 360 }}>
      <AutocompleteInput
        label="Country"
        options={[
          { value: "United States", label: "United States" },
          { value: "Canada", label: "Canada" },
          { value: "United Kingdom", label: "United Kingdom" },
          { value: "Germany", label: "Germany" },
          { value: "India", label: "India" },
        ]}
        value={country}
        onChange={(next) => setCountry(String(next ?? ""))}
      />
    </div>
  );
}

function ChoiceChipGroupDemo() {
  const [chip, setChip] = useState("standard");
  const [plainChip, setPlainChip] = useState("medium");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: "#405b4d", marginBottom: 8 }}>With color swatch</div>
        <ChoiceChipGroupInput
          ariaLabel="Shipping speed"
          color="#087d70"
          options={[
            { value: "economy", label: "Economy", backgroundColor: "#f0f9ff", textColor: "#0369a1", swatchColor: "#0284c7" },
            { value: "standard", label: "Standard", backgroundColor: "#eef8f3", textColor: "#087d70", swatchColor: "#087d70" },
            { value: "express", label: "Express", backgroundColor: "#fff7ed", textColor: "#c2410c", swatchColor: "#ea580c" },
            { value: "overnight", label: "Overnight", backgroundColor: "#f5f3ff", textColor: "#6d28d9", swatchColor: "#7c3aed" },
          ]}
          value={chip}
          onChange={(next) => setChip(String(next))}
        />
      </div>
      <div>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: "#405b4d", marginBottom: 8 }}>Without color box (showSwatch=&#123;false&#125;)</div>
        <ChoiceChipGroupInput
          ariaLabel="Priority level"
          color="#087d70"
          showSwatch={false}
          options={[
            { value: "low", label: "Low" },
            { value: "medium", label: "Medium" },
            { value: "high", label: "High" },
            { value: "urgent", label: "Urgent" },
          ]}
          value={plainChip}
          onChange={(next) => setPlainChip(String(next))}
        />
      </div>
    </div>
  );
}

function GroupedChoiceListDemo() {
  const [grouped, setGrouped] = useState("fedex-ground");
  return (
    <div style={{ maxWidth: 460 }}>
      <GroupedChoiceListInput
        ariaLabel="Carrier service"
        groups={[
          {
            label: "FedEx",
            options: [
              { value: "fedex-ground", label: "Ground (3–5 days)" },
              { value: "fedex-2day", label: "2Day (Guaranteed)" },
            ],
          },
          {
            label: "UPS",
            options: [{ value: "ups-ground", label: "UPS Ground (3–5 days)" }],
          },
        ]}
        value={grouped}
        onChange={setGrouped}
      />
    </div>
  );
}

function SegmentedTabsDemo() {
  const [tab, setTab] = useState("overview");
  return (
    <SegmentedTabsInput
      ariaLabel="Demo view tabs"
      options={[
        { value: "overview", label: "Overview" },
        { value: "specs", label: "Specifications" },
        { value: "inventory", label: "Inventory" },
      ]}
      value={tab}
      onChange={setTab}
    />
  );
}

function CurrencyDemo() {
  const [values, setValues] = useState<Record<string, string>>({
    USD: "189.50",
    EUR: "174.00",
    GBP: "149.99",
    INR: "15800",
    JPY: "28500",
    CAD: "259.00",
  });
  const currencies = [
    { code: "USD", label: "US Dollar", flag: "🇺🇸", symbol: "$" },
    { code: "EUR", label: "Euro", flag: "🇪🇺", symbol: "€" },
    { code: "GBP", label: "British Pound", flag: "🇬🇧", symbol: "£" },
    { code: "INR", label: "Indian Rupee", flag: "🇮🇳", symbol: "₹" },
    { code: "JPY", label: "Japanese Yen", flag: "🇯🇵", symbol: "¥" },
    { code: "CAD", label: "Canadian Dollar", flag: "🇨🇦", symbol: "CA$" },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
      {currencies.map(({ code, label, flag, symbol }) => (
        <CurrencyNumberInput
          key={code}
          label={`${label} (${code})`}
          currency={code}
          flag={flag}
          symbol={symbol}
          value={values[code]}
          onChange={(event) =>
            setValues((current) => ({ ...current, [code]: event.target.value }))
          }
        />
      ))}
    </div>
  );
}

function StepperDemo() {
  const [qty, setQty] = useState(4);
  return (
    <div style={{ maxWidth: 260 }}>
      <NumberStepperInput value={qty} min={1} max={100} onChange={setQty} />
    </div>
  );
}

function SearchDemo() {
  const [skuQuery, setSkuQuery] = useState("");
  const [productQuery, setProductQuery] = useState("Alpine Jacket");
  const [orderQuery, setOrderQuery] = useState("");
  const [lastSubmitted, setLastSubmitted] = useState("");
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18 }}>
      <div>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: "#405b4d", marginBottom: 6 }}>
          Catalog / SKU search (clearable)
        </div>
        <SearchInput
          value={skuQuery}
          onChange={setSkuQuery}
          placeholder="Search products, SKUs, or brands..."
          onClear={() => setSkuQuery("")}
        />
      </div>
      <div>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: "#405b4d", marginBottom: 6 }}>
          With submit button (onSearch)
        </div>
        <SearchInput
          value={productQuery}
          onChange={setProductQuery}
          placeholder="Search customers or leads..."
          searchButtonLabel="Search"
          minCharacters={2}
          onSearch={() => setLastSubmitted(`Searched: "${productQuery}"`)}
          onClear={() => {
            setProductQuery("");
            setLastSubmitted("");
          }}
        />
        {lastSubmitted && (
          <div style={{ fontSize: 11.5, color: "#087d70", marginTop: 4, fontWeight: 600 }}>
            {lastSubmitted}
          </div>
        )}
      </div>
      <div>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: "#405b4d", marginBottom: 6 }}>
          Enter to search (medium size)
        </div>
        <SearchInput
          size="medium"
          value={orderQuery}
          onChange={setOrderQuery}
          placeholder="Order ID or tracking number (press Enter)"
          onEnter={() => setLastSubmitted(`Enter lookup: "${orderQuery}"`)}
          onClear={() => setOrderQuery("")}
        />
      </div>
      <div>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: "#405b4d", marginBottom: 6 }}>
          Loading state
        </div>
        <SearchInput
          value="Northstar"
          onChange={() => undefined}
          isLoading
          placeholder="Searching fulfillment centers..."
          onSearch={() => undefined}
        />
      </div>
      <div>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: "#405b4d", marginBottom: 6 }}>
          Disabled state
        </div>
        <SearchInput
          value=""
          onChange={() => undefined}
          disabled
          placeholder="Search disabled while syncing..."
        />
      </div>
    </div>
  );
}

function ColorPickerDemo() {
  const [color, setColor] = useState("#087d70");
  return (
    <div style={{ maxWidth: 340 }}>
      <ColorPickerInput label="Brand color" value={color} onChange={setColor} />
    </div>
  );
}

function EmojiTextDemo() {
  const [text, setText] = useState("Ready for dispatch 🚀");
  return (
    <div style={{ maxWidth: 460 }}>
      <EmojiTextInput label="Status note" value={text} onChange={setText} maxLength={120} />
    </div>
  );
}

function EmojiPickerDemo() {
  const [emoji, setEmoji] = useState("🚀");
  return (
    <EmojiPickerInput
      label="Pick an emoji"
      value={emoji}
      onChange={(nextEmoji) => setEmoji(nextEmoji)}
    />
  );
}

function IconPickerDemo() {
  const [iconName, setIconName] = useState("ShoppingCartOutlined");
  return (
    <IconPicker
      label="Pick an icon"
      value={iconName}
      onChange={(name) => setIconName(name)}
    />
  );
}

const logoButtonGridItems: readonly LogoButtonItem[] = [
  { id: "stripe", title: "Stripe", subtitle: "Payment Gateway", logo: "S", logoBg: "#635bff", connected: true },
  { id: "razorpay", title: "Razorpay", subtitle: "Payment Gateway", logo: "R", logoBg: "#0c2451", connected: true },
  { id: "paypal", title: "PayPal", subtitle: "Payment Gateway", logo: "P", logoBg: "#003087", connected: false },
  { id: "brevo", title: "Brevo", subtitle: "Transactional Email", logo: "B", logoBg: "#0b3d2e", connected: true },
  { id: "shippo", title: "Shippo", subtitle: "Shipping Rates", logo: "Sp", logoBg: "#155e4b", connected: true },
  { id: "groq", title: "Groq Cloud", subtitle: "AI API Provider", logo: "G", logoBg: "#c2410c", connected: true },
];

function LogoButtonGridDemo() {
  const [selected, setSelected] = useState("stripe");
  return (
    <LogoButtonGrid
      selectedId={selected}
      onSelect={setSelected}
      items={logoButtonGridItems}
    />
  );
}

const navTabItems: readonly NavTabItem[] = [
  { id: "integrations", label: "Integrations", icon: <AppsOutlinedIcon fontSize="small" />, badge: "6/18" },
  { id: "company", label: "Company profile", icon: <BusinessOutlinedIcon fontSize="small" /> },
  { id: "addresses", label: "Addresses", icon: <PublicOutlinedIcon fontSize="small" />, badge: 2 },
  { id: "features", label: "Features", icon: <TuneOutlinedIcon fontSize="small" />, badge: "5/7" },
  { id: "tickets", label: "Support tickets", icon: <SupportAgentOutlinedIcon fontSize="small" /> },
  { id: "billing", label: "Billing", icon: <ReceiptLongOutlinedIcon fontSize="small" /> },
  { id: "security", label: "Security", icon: <SecurityOutlinedIcon fontSize="small" /> },
];

function NavTabButtonsDemo() {
  const [active, setActive] = useState("integrations");
  return (
    <NavTabButtons
      activeId={active}
      onChange={setActive}
      ariaLabel="Workspace settings"
      items={navTabItems}
    />
  );
}

const navigationTabs: readonly HorizontalTabsNavigationItem[] = [
  { id: "overview", label: "Overview", icon: <AppsOutlinedIcon fontSize="small" /> },
  { id: "members", label: "Members", icon: <BusinessOutlinedIcon fontSize="small" />, badge: 8 },
  { id: "activity", label: "Activity", icon: <CalendarMonthOutlinedIcon fontSize="small" /> },
  { id: "security", label: "Security", icon: <SecurityOutlinedIcon fontSize="small" /> },
];

function PolyFormNavigationDemo() {
  const [active, setActive] = useState("home");
  return (
    <PolyFormNavigation
      brand={{ name: "Northstar", mark: "N" }}
      labels={{ navigation: "Workspace navigation", collapse: "Collapse navigation", expand: "Expand navigation", brandMarkAlt: "Northstar" }}
      activeEntryId={active}
      sections={[
        { id: "workspace", label: "Workspace", entries: [
          { id: "home", label: "Overview", icon: "dashboard" },
          { id: "customers", label: "Customers", icon: "users", count: 24 },
          { id: "orders", label: "Orders", icon: "orders", badge: "New" },
        ] },
        { id: "manage", label: "Manage", entries: [
          { id: "products", label: "Products", icon: "products" },
          { id: "settings", label: "Settings", icon: "settings" },
        ] },
      ]}
      footerEntries={[{ id: "help", label: "Help center", icon: "help" }]}
      onNavigate={(entry) => setActive(entry.id)}
      topBar={{
        actions: [{ id: "messages", label: "Messages", icon: "messages", count: 3 }],
        profile: { name: "Avery Morgan", email: "avery@northstar.example", role: "Workspace admin", items: [
          { id: "profile", label: "Profile", icon: "profile" },
          { id: "account-settings", label: "Account settings", icon: "settings" },
        ] },
      }}
    >
      <div className={navigationDemoStyles.shellContent}>
        <strong>Workspace overview</strong>
        <span>Navigation controls stay configurable; your application owns each page and route.</span>
      </div>
    </PolyFormNavigation>
  );
}

function FeatureSidebarNavigationDemo() {
  const [active, setActive] = useState("introduction");
  return (
    <FeatureSidebarNavigation
      introduction={{ id: "introduction", label: "Introduction", icon: <InfoOutlinedIcon fontSize="small" />, reviewed: true, count: 2 }}
      sections={[
        { id: "forms", label: "Form controls", entries: [
          { id: "text", label: "Text & basic inputs", icon: <TextFieldsOutlinedIcon fontSize="small" />, reviewed: true, count: 4 },
          { id: "selection", label: "Selection & dropdowns", icon: <CheckBoxOutlinedIcon fontSize="small" />, count: 13 },
        ] },
        { id: "data", label: "Data", entries: [
          { id: "payments", label: "Payments", icon: <CreditCardOutlinedIcon fontSize="small" />, reviewed: true, count: 2 },
        ] },
      ]}
      activeEntryId={active}
      quickLinks={[{ id: "install", label: "Installation" }, { id: "examples", label: "Examples" }]}
      labels={{ navigation: "Component catalog", featureModules: "Components", inThisFeature: "Quick links", reviewed: "Reviewed" }}
      onNavigate={(entry) => setActive(entry.id)}
    />
  );
}

function EmailTemplateSidebarNavigationDemo() {
  const [selected, setSelected] = useState("order-confirmation");
  return (
    <EmailTemplateSidebarNavigation
      data={{ groups: [
        { id: "orders", label: "Orders", templates: [
          { id: "order-confirmation", label: "Order confirmation" },
          { id: "shipping-update", label: "Shipping update" },
        ] },
        { id: "account", label: "Account", templates: [
          { id: "welcome", label: "Welcome email" },
          { id: "password-reset", label: "Password reset" },
        ] },
      ] }}
      labels={{ title: "Email templates", navigation: "Email template navigation", empty: "No templates yet." }}
      selectedId={selected}
      onSelect={setSelected}
    />
  );
}

const websiteProjectData: WebsiteProjectSidebarNavigationData = {
  folders: ["src", "src/components", "src/pages", "public", "public/images"],
  files: [
    { path: "src/App.tsx" },
    { path: "src/main.tsx" },
    { path: "src/components/Header.tsx" },
    { path: "src/components/Footer.tsx" },
    { path: "src/pages/Home.tsx" },
    { path: "public/images/brand-mark.svg" },
    { path: "package.json" },
  ],
};

function WebsiteProjectSidebarNavigationDemo() {
  const [selected, setSelected] = useState<string | null>("src/App.tsx");
  return (
    <WebsiteProjectSidebarNavigation
      data={websiteProjectData}
      labels={{ title: "Project files", navigation: "Website project files", empty: "No files in this project.", eyebrow: "EDITOR", files: "files", actions: "Project actions" }}
      selectedPath={selected}
      defaultExpandedFolders={["src", "src/components"]}
      showFileCount
      actions={[
        { id: "new-file", label: "New file", icon: <span aria-hidden="true">＋</span>, onClick: () => undefined },
        { id: "new-folder", label: "New folder", icon: <span aria-hidden="true">▣</span>, onClick: () => undefined },
      ]}
      onSelect={setSelected}
    />
  );
}

function HorizontalTabsNavigationDemo() {
  const [selected, setSelected] = useState("overview");
  return <HorizontalTabsNavigation tabs={navigationTabs} ariaLabel="Workspace sections" selectedId={selected} onSelect={setSelected} />;
}

function SearchBarFieldDemo() {
  const [query, setQuery] = useState("");
  return (
    <SearchBarField
      value={query}
      onChange={setQuery}
      onSearch={(next) => console.log("Search:", next)}
    />
  );
}

function FileUploadCardsDemo() {
  const [files, setFiles] = useState<UploadedFileCardItem[]>([
    { id: "1", name: "shipment-100101-waybill.jpg", extension: "JPG", sizeLabel: "420 KB" },
    { id: "2", name: "shipment-100101-inspection.pdf", extension: "PDF", sizeLabel: "1.1 MB" },
  ]);
  return (
    <FileUploadCards
      title="Other evidence"
      files={files}
      maxFiles={10}
      maxSizeLabel="2.38 MB each"
      onAddFiles={(incoming) =>
        setFiles((prev) => [
          ...prev,
          ...incoming.map((f, idx) => ({
            id: `${Date.now()}-${idx}`,
            name: f.name,
            extension: f.name.split(".").pop()?.toUpperCase() ?? "FILE",
            sizeLabel: `${Math.max(1, Math.round(f.size / 1024))} KB`,
          })),
        ])
      }
      onDelete={(id) => setFiles((prev) => prev.filter((item) => item.id !== id))}
    />
  );
}

function ToggleSwitchDemo() {
  const [values, setValues] = useState<Record<string, boolean>>({
    email: true,
    sms: false,
  });
  return (
    <GroupedToggleSwitch
      values={values}
      onChange={setValues}
      items={[
        { id: "email", label: "Email" },
        { id: "sms", label: "SMS" },
      ]}
    />
  );
}

function CheckboxPermissionCardDemo() {
  const [selected, setSelected] = useState<string[]>(["orders"]);
  return (
    <GroupedCheckboxList
      selectedIds={selected}
      onChange={setSelected}
      items={[
        { id: "orders", label: "Orders" },
        { id: "inventory", label: "Inventory" },
        { id: "customers", label: "Customers" },
      ]}
    />
  );
}

function CreditCardPaymentFormDemo() {
  const [card, setCard] = useState<CreditCardPaymentFormValue>({
    cardholderName: "Alex Vance",
    cardNumber: "4111 1111 1111 1111",
    expiration: "12/28",
    cvc: "123",
    firstName: "Alex",
    lastName: "Vance",
    billingAddress: {
      streetAddress: "123 Market Street",
      streetAddress2: "Suite 400",
      city: "San Francisco",
      state: "California",
      postalCode: "94105",
      country: "United States",
    },
  });
  return (
    <CreditCardPaymentForm
      value={card}
      onChange={setCard}
    />
  );
}

function ExpressCheckoutDemo(): JSX.Element {
  const [selectedId, setSelectedId] = useState<number | string | null>("visa-primary");
  const [card, setCard] = useState<CreditCardPaymentFormValue>({
    cardholderName: "Alex Vance",
    cardNumber: "",
    expiration: "",
    cvc: "",
    firstName: "Alex",
    lastName: "Vance",
    billingAddress: {
      streetAddress: "123 Market Street",
      city: "San Francisco",
      state: "California",
      postalCode: "94105",
      country: "United States",
    },
  });
  const methods: ExpressCheckoutSavedPaymentMethod[] = [
    {
      id: "visa-primary",
      cardBrand: "VISA",
      brandLabel: "Visa",
      last4: "4242",
      cardholderName: "Alex Vance",
      expiryMonth: 8,
      expiryYear: 2028,
      isDefault: true,
      billingAddress: {
        name: "Alex Vance",
        line1: "123 Market Street",
        city: "San Francisco",
        region: "California",
        postalCode: "94105",
        country: "United States",
      },
    },
    {
      id: "mastercard-work",
      cardBrand: "MASTERCARD",
      brandLabel: "Mastercard",
      last4: "8106",
      cardholderName: "Alex Vance",
      expiryMonth: 11,
      expiryYear: 2027,
    },
  ];

  return (
    <ExpressCheckout
      heading="Choose a payment method"
      description="These labels and saved payment details are supplied by the application."
      savedPaymentMethodsLabel="Available methods"
      savedPaymentMethods={methods}
      selectedSavedPaymentMethodId={selectedId}
      savedPaymentMethodLabels={{
        groupAriaLabel: "Checkout payment methods",
        savedPaymentMethodsAriaLabel: "Saved cards",
        defaultBadge: "Preferred",
        expiresLabel: "Expires",
        billingAddressLabel: "Billing address",
      }}
      onPaymentMethodChange={(method) => setSelectedId(method ? method.id ?? method.savedPaymentMethodId ?? null : null)}
      newPaymentMethodLabel="Enter a different card"
      newPaymentMethodContent={(
        <CreditCardPaymentForm
          value={card}
          onChange={setCard}
          showBillingName
          showBillingAddress
        />
      )}
    />
  );
}

function LogoUploadDemo() {
  const [logoUrl, setLogoUrl] = useState("");
  return (
    <LogoUploadInput
      value={logoUrl}
      onChange={setLogoUrl}
      label="Company logo / icon"
      helperText="PNG, JPG, or SVG · Recommended 150×150px"
      style={{ width: "100%" }}
    />
  );
}

function ImageSlotsDemo() {
  const [slots, setSlots] = useState<string[]>([
    "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=400&q=80",
    "",
    "",
  ]);
  const slotLabels = [
    { label: "Main", required: true },
    ...Array.from({ length: 11 }, (_, idx) => ({ label: `Additional ${idx + 1}` })),
  ];
  return (
    <ImageSlotsUpload
      headerLabel="Product images (12 slots · max 3 columns)"
      slots={slotLabels}
      values={slots}
      onChange={setSlots}
    />
  );
}

function MultipleImageUploadDemo() {
  const [images, setImages] = useState<Record<string, string>>({
    "front.jpg": "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=400&q=80",
    "detail.jpg": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
  });
  return (
    <MultipleImageUploadInput
      value={images}
      onChange={setImages}
      maxFiles={8}
      maxSizeMB={5}
    />
  );
}

function MultipleFileUploadDemo() {
  const [files, setFiles] = useState<File[]>([]);
  return (
    <div style={{ width: "100%" }}>
      <MultipleFileUploadInput
        label=""
        value={files}
        onChange={setFiles}
        accept=".pdf,.csv,.xlsx,.png,.jpg"
        maxFiles={5}
        maxSizeMB={10}
      />
    </div>
  );
}

function CodeEditorDemo() {
  const [code, setCode] = useState(
    `<section style="padding: 24px; font-family: Inter, sans-serif;">\n  <h1>Hello PolyForm</h1>\n  <p>Edit live HTML, CSS, and JS files.</p>\n</section>`,
  );
  return (
    <CodeEditorInput
      language="html"
      value={code}
      onChange={setCode}
      maxHeight="260px"
    />
  );
}

function PaginationDemo() {
  const [page, setPage] = useState(2);
  const [pageSize, setPageSize] = useState(25);
  return (
    <PaginationComponent
      totalItems={142}
      pageSize={pageSize}
      currentPage={page}
      itemLabel="products"
      onPageChange={(_e, nextPage) => setPage(nextPage)}
      onPageSizeChange={(nextPageSize) => {
        setPageSize(nextPageSize);
        setPage(1);
      }}
    />
  );
}

const FILTER_FIELDS: readonly PolyFormFilterField[] = [
  { field: "order.status", headerName: "Order status", type: "string" },
  { field: "order.total", headerName: "Order total", type: "number" },
  { field: "order.createdAt", headerName: "Order date", type: "date" },
  { field: "order.paymentMethod", headerName: "Payment method", type: "list" },
  { field: "user.name", headerName: "Customer name", type: "string" },
  { field: "user.email", headerName: "Customer email", type: "string" },
  { field: "user.country", headerName: "Customer country", type: "string" },
  { field: "user.isVerified", headerName: "Verified customer", type: "boolean" },
  { field: "user.customerSince", headerName: "Customer since", type: "date" },
  { field: "product.title", headerName: "Product title", type: "string" },
  { field: "product.category", headerName: "Product category", type: "list" },
  { field: "product.price", headerName: "Product price", type: "number" },
  { field: "product.stock", headerName: "Available stock", type: "number" },
  { field: "shipping.city", headerName: "Shipping city", type: "string" },
  { field: "shipping.country", headerName: "Shipping country", type: "string" },
  { field: "shipping.carrier", headerName: "Shipping carrier", type: "string" },
  { field: "shipping.status", headerName: "Shipping status", type: "string" },
];

const INITIAL_FILTER_MODEL: PolyFormFilterModel = {
  items: [
    { id: "filter-verified", field: "user.isVerified", operator: "is", value: true },
    { id: "filter-order-status", field: "order.status", operator: "equals", value: "processing" },
    { id: "filter-product-title", field: "product.title", operator: "contains", value: "wireless" },
    { id: "filter-product-category", field: "product.category", operator: "isOneOf", value: ["electronics", "accessories"] },
    { id: "filter-product-price", field: "product.price", operator: ">=", value: 100 },
    { id: "filter-product-stock", field: "product.stock", operator: ">", value: 0 },
    { id: "filter-user-country", field: "user.country", operator: "equals", value: "United States" },
    { id: "filter-shipping-city", field: "shipping.city", operator: "equals", value: "San Francisco" },
    { id: "filter-order-date", field: "order.createdAt", operator: "after", value: "2025-12-01" },
    { id: "filter-user-email", field: "user.email", operator: "endsWith", value: "@northstar.example" },
    { id: "filter-shipping-carrier", field: "shipping.carrier", operator: "equals", value: "FedEx" },
  ],
  logicOperator: "and",
  filterQuery: {
    id: "orders-root",
    combinator: "and",
    rules: [
      { id: "filter-verified", field: "user.isVerified", operator: "is", value: true },
      { id: "filter-order-status", field: "order.status", operator: "equals", value: "processing" },
      {
        id: "product-group",
        combinator: "or",
        rules: [
          { id: "filter-product-title", field: "product.title", operator: "contains", value: "wireless" },
          { id: "filter-product-category", field: "product.category", operator: "isOneOf", value: ["electronics", "accessories"] },
          {
            id: "product-price-stock-group",
            combinator: "and",
            rules: [
              { id: "filter-product-price", field: "product.price", operator: ">=", value: 100 },
              { id: "filter-product-stock", field: "product.stock", operator: ">", value: 0 },
            ],
          },
        ],
      },
      {
        id: "location-group",
        combinator: "or",
        rules: [
          { id: "filter-user-country", field: "user.country", operator: "equals", value: "United States" },
          { id: "filter-shipping-city", field: "shipping.city", operator: "equals", value: "San Francisco" },
        ],
      },
      { id: "filter-order-date", field: "order.createdAt", operator: "after", value: "2025-12-01" },
      { id: "filter-user-email", field: "user.email", operator: "endsWith", value: "@northstar.example" },
      { id: "filter-shipping-carrier", field: "shipping.carrier", operator: "equals", value: "FedEx" },
    ],
  },
};

const FILTER_SQL_COLUMNS: readonly FilterSqlColumn[] = [
  { field: "order.id", expression: "o.id", tableAlias: "o", type: "number" },
  { field: "order.status", expression: "o.status", tableAlias: "o", type: "string" },
  { field: "order.total", expression: "o.total_amount", tableAlias: "o", type: "number" },
  { field: "order.createdAt", expression: "o.created_at", tableAlias: "o", type: "date" },
  { field: "order.paymentMethod", expression: "o.payment_method", tableAlias: "o", type: "list" },
  { field: "user.id", expression: "u.id", tableAlias: "u", type: "number" },
  { field: "user.name", expression: "u.full_name", tableAlias: "u", type: "string" },
  { field: "user.email", expression: "u.email", tableAlias: "u", type: "string" },
  { field: "user.country", expression: "u.country", tableAlias: "u", type: "string" },
  { field: "user.isVerified", expression: "u.is_verified", tableAlias: "u", type: "boolean" },
  { field: "user.customerSince", expression: "u.created_at", tableAlias: "u", type: "date" },
  { field: "product.id", expression: "p.id", tableAlias: "p", type: "number" },
  { field: "product.title", expression: "p.title", tableAlias: "p", type: "string" },
  { field: "product.category", expression: "p.category", tableAlias: "p", type: "list" },
  { field: "product.price", expression: "p.unit_price", tableAlias: "p", type: "number" },
  { field: "product.stock", expression: "p.stock_quantity", tableAlias: "p", type: "number" },
  { field: "shipping.id", expression: "s.id", tableAlias: "s", type: "number" },
  { field: "shipping.city", expression: "s.city", tableAlias: "s", type: "string" },
  { field: "shipping.country", expression: "s.country", tableAlias: "s", type: "string" },
  { field: "shipping.carrier", expression: "s.carrier", tableAlias: "s", type: "string" },
  { field: "shipping.status", expression: "s.status", tableAlias: "s", type: "string" },
];

const FILTER_OUTPUT_COLUMNS = [
  { value: "user.id", label: "User ID" },
  { value: "user.name", label: "Name" },
  { value: "user.email", label: "Email" },
  { value: "user.country", label: "Country" },
  { value: "user.isVerified", label: "Verified" },
  { value: "user.customerSince", label: "Customer since" },
  { value: "order.id", label: "Order ID" },
  { value: "order.status", label: "Order status" },
  { value: "order.total", label: "Order total" },
  { value: "product.title", label: "Product title" },
  { value: "product.category", label: "Product category" },
  { value: "product.price", label: "Product price" },
  { value: "shipping.city", label: "Shipping city" },
  { value: "shipping.carrier", label: "Shipping carrier" },
];

const FILTER_SQL_BASES = [
  { value: "orders", label: "Orders", from: { table: "orders", alias: "o" }, orderBy: ["o.created_at DESC"] },
  { value: "users", label: "Users", from: { table: "users", alias: "u" }, orderBy: ["u.created_at DESC"] },
  { value: "products", label: "Products", from: { table: "products", alias: "p" }, orderBy: ["p.title ASC"] },
  { value: "shipping", label: "Shipping addresses", from: { table: "shipping_addresses", alias: "s" }, orderBy: ["s.city ASC"] },
] as const satisfies readonly { value: string; label: string; from: FilterSqlSource; orderBy: readonly string[] }[];

type FilterSqlBaseId = (typeof FILTER_SQL_BASES)[number]["value"];

const FILTER_SQL_JOINS: Readonly<Record<FilterSqlBaseId, readonly FilterSqlJoin[]>> = {
  orders: [
    { alias: "u", table: "users", on: "u.id = o.user_id" },
    { alias: "oi", table: "order_items", on: "oi.order_id = o.id" },
    { alias: "p", table: "products", on: "p.id = oi.product_id", requires: ["oi"] },
    { alias: "s", table: "shipping_addresses", on: "s.id = o.shipping_address_id", type: "LEFT JOIN" },
  ],
  users: [
    { alias: "o", table: "orders", on: "o.user_id = u.id" },
    { alias: "oi", table: "order_items", on: "oi.order_id = o.id", requires: ["o"] },
    { alias: "p", table: "products", on: "p.id = oi.product_id", requires: ["oi"] },
    { alias: "s", table: "shipping_addresses", on: "s.id = o.shipping_address_id", type: "LEFT JOIN", requires: ["o"] },
  ],
  products: [
    { alias: "oi", table: "order_items", on: "oi.product_id = p.id" },
    { alias: "o", table: "orders", on: "o.id = oi.order_id", requires: ["oi"] },
    { alias: "u", table: "users", on: "u.id = o.user_id", requires: ["o"] },
    { alias: "s", table: "shipping_addresses", on: "s.id = o.shipping_address_id", type: "LEFT JOIN", requires: ["o"] },
  ],
  shipping: [
    { alias: "o", table: "orders", on: "o.shipping_address_id = s.id" },
    { alias: "u", table: "users", on: "u.id = o.user_id", requires: ["o"] },
    { alias: "oi", table: "order_items", on: "oi.order_id = o.id", requires: ["o"] },
    { alias: "p", table: "products", on: "p.id = oi.product_id", requires: ["oi"] },
  ],
};

function AndOrFilterBuilderDemo() {
  const [model, setModel] = useState<PolyFormFilterModel>(INITIAL_FILTER_MODEL);
  const [baseId, setBaseId] = useState<FilterSqlBaseId>("users");
  const [selectedFields, setSelectedFields] = useState<Array<string | number>>([
    "user.name",
    "user.email",
    "user.country",
  ]);
  const base = FILTER_SQL_BASES.find((table) => table.value === baseId) ?? FILTER_SQL_BASES[1];
  const sqlPreview = buildFilterSql(model, {
    from: base.from,
    columns: FILTER_SQL_COLUMNS,
    selectedFields: selectedFields.map(String),
    joins: FILTER_SQL_JOINS[baseId],
    orderBy: base.orderBy,
  });
  return (
    <div className="pf-filter-builder-demo">
      <AndOrFilterBuilder
        title="Match across orders, products, customers, and shipping"
        columns={FILTER_FIELDS}
        value={model}
        onChange={setModel}
        showLivePreview
        livePreviewTitle="Live filter preview"
        addConditionLabel="Add condition"
        emptyMessage="Add a condition to start building this filter."
      />
      <section className="pf-filter-sql-card" aria-live="polite" aria-label="Equivalent SQL query">
        <header className="pf-filter-sql-header">
          <div>
            <span className="pf-filter-preview-eyebrow">Equivalent SQL</span>
            <h3>Generated query</h3>
            <p>Current filter values are rendered directly in the query.</p>
          </div>
          <span className="pf-filter-sql-dialect">PostgreSQL · inline values</span>
        </header>
        <div className="pf-filter-sql-controls">
          <SelectInput
            label="FROM table"
            value={baseId}
            options={FILTER_SQL_BASES.map(({ value, label }) => ({ value, label }))}
            onChange={(event) => setBaseId(event.target.value as FilterSqlBaseId)}
          />
          <CheckboxGroupInput
            label="SELECT columns"
            row
            options={FILTER_OUTPUT_COLUMNS}
            value={selectedFields}
            onChange={setSelectedFields}
          />
          <p className="pf-filter-sql-hint">
            Only joins needed by the selected columns and complete filter conditions are included. Clear all conditions and keep Users selected to see a users-only query.
          </p>
        </div>
        <pre className="pf-filter-sql-code">{sqlPreview}</pre>
        <details className="pf-filter-json-details">
          <summary>View filter model JSON</summary>
          <pre>{JSON.stringify(model.filterQuery ?? model, null, 2)}</pre>
        </details>
      </section>
    </div>
  );
}

function SavedViewsNavigationDemo() {
  const columns: PolyFormFilterField[] = [
    { field: "status", headerName: "Status", type: "string" },
    { field: "total", headerName: "Order total", type: "number" },
    { field: "customer.verified", headerName: "Customer verified", type: "boolean" },
  ];
  const [views, setViews] = useState<PolyFormSavedView[]>([
    {
      id: "priority-orders",
      name: "Priority orders",
      notes: "Orders that need a quick follow up.",
      filterModel: {
        items: [{ field: "status", operator: "equals", value: "Processing" }],
        logicOperator: "and",
      },
    },
    {
      id: "large-orders",
      name: "Large orders",
      filterModel: {
        items: [{ field: "total", operator: ">=", value: 250 }],
        logicOperator: "and",
      },
    },
  ]);
  const [selectedViewId, setSelectedViewId] = useState<string | null>("priority-orders");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingView, setEditingView] = useState<PolyFormSavedView | null>(null);

  return (
    <div className={savedViewsDemoStyles.container}>
      <SavedViewsNavigation
        columns={columns}
        views={views}
        selectedViewId={selectedViewId}
        dialogOpen={dialogOpen}
        initialView={editingView}
        onDialogOpenChange={setDialogOpen}
        onAdd={() => { setEditingView(null); setDialogOpen(true); }}
        onEdit={(view) => { setEditingView(view); setDialogOpen(true); }}
        onSelect={(view) => setSelectedViewId(view?.id ?? null)}
        onSave={(draft, original) => {
          if (original) {
            setViews((current) => current.map((view) => view.id === original.id ? { ...original, ...draft } : view));
            setEditingView(null);
            return;
          }
          const created = { id: `view-${Date.now()}`, ...draft };
          setViews((current) => [...current, created]);
          setSelectedViewId(created.id);
          setEditingView(null);
        }}
        onDelete={(view) => {
          setViews((current) => current.filter((item) => item.id !== view.id));
          if (selectedViewId === view.id) setSelectedViewId(null);
        }}
      />
    </div>
  );
}

function TextFieldDemo() {
  const [name, setName] = useState("Northstar Retail Group");
  const [bio, setBio] = useState("Outdoor apparel and technical gear storefront.");
  return (
    <div style={{ display: "grid", gap: 14, maxWidth: 460 }}>
      <TextFieldInput
        label="Company name"
        placeholder="Enter company name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <TextFieldInput
        label="Description"
        placeholder="Short description..."
        value={bio}
        onChange={(e) => setBio(e.target.value)}
        multiline
        rows={3}
      />
    </div>
  );
}

function PasswordDemo() {
  const [password, setPassword] = useState("Northstar#2026");
  return (
    <div style={{ maxWidth: 380 }}>
      <PasswordInput
        label="Password"
        placeholder="Create a password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        helperText="Toggle the eye icon to show or hide."
      />
    </div>
  );
}

function PhoneDemo() {
  const [phone, setPhone] = useState("+14155552671");
  return (
    <div style={{ maxWidth: 380 }}>
      <PhoneInput
        label="Phone number"
        value={phone}
        onChange={(next) =>
          setPhone(typeof next === "string" ? next : next?.target?.value ?? "")
        }
      />
    </div>
  );
}

function CurrencyDropdownDemo() {
  const [currency, setCurrency] = useState<string>("USD");
  return (
    <div style={{ maxWidth: 360 }}>
      <CurrencyInput
        label="Settlement currency"
        value={currency}
        onChange={(e) => setCurrency(e.target.value)}
      />
    </div>
  );
}

const LAZY_PEOPLE = [
  { value: "1", label: "Avery Morgan" },
  { value: "2", label: "Jordan Patel" },
  { value: "3", label: "Maya Chen" },
  { value: "4", label: "Liam Brooks" },
  { value: "5", label: "Sofia Alvarez" },
  { value: "6", label: "Noah Kim" },
  { value: "7", label: "Emma Rossi" },
  { value: "8", label: "Oliver Singh" },
];

function fetchLazyPeople(
  searchText: string,
  start: number,
  pageSize: number,
): Promise<LazyFetchResult> {
  const q = searchText.trim().toLowerCase();
  const filtered = q
    ? LAZY_PEOPLE.filter((item) => item.label.toLowerCase().includes(q))
    : LAZY_PEOPLE;
  const options = filtered.slice(start, start + pageSize);
  return Promise.resolve({
    options,
    hasMore: start + pageSize < filtered.length,
    totalCount: filtered.length,
  });
}

function LazyAutocompleteDemo() {
  const [selected, setSelected] = useState<string | number | null>(
    LAZY_PEOPLE[0].value,
  );
  return (
    <div style={{ maxWidth: 360 }}>
      <LazyAutocompleteInput
        label="Account owner"
        placeholder="Search team members..."
        fetchOptions={fetchLazyPeople}
        pageSize={4}
        initialOption={LAZY_PEOPLE[0]}
        value={selected}
        onChange={(_e, next) => setSelected(next?.value ?? null)}
      />
    </div>
  );
}

function RadioInputDemo() {
  const [selected, setSelected] = useState("express");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
      <RadioInput
        label="Standard shipping"
        checked={selected === "standard"}
        onChange={() => setSelected("standard")}
        name="standalone-shipping"
        value="standard"
      />
      <RadioInput
        label="Express shipping"
        checked={selected === "express"}
        onChange={() => setSelected("express")}
        name="standalone-shipping"
        value="express"
      />
      <RadioInput
        label="Overnight (disabled)"
        checked={selected === "overnight"}
        onChange={() => setSelected("overnight")}
        name="standalone-shipping"
        value="overnight"
        disabled
      />
    </div>
  );
}

function RadioGroupDemo() {
  const [plan, setPlan] = useState<string | number>("pro");
  const [billing, setBilling] = useState<string | number>("annual");
  return (
    <div style={{ display: "grid", gap: 20, maxWidth: 460 }}>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#173e2c", marginBottom: 6 }}>
          Plan tier (vertical)
        </div>
        <RadioGroupInput
          value={plan}
          onChange={setPlan}
          options={[
            { value: "starter", label: "Starter — Free" },
            { value: "pro", label: "Pro — $29/mo" },
            { value: "enterprise", label: "Enterprise — Custom" },
          ]}
        />
      </div>
      <div>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#173e2c", marginBottom: 6 }}>
          Billing cycle (horizontal)
        </div>
        <RadioGroupInput
          row
          value={billing}
          onChange={setBilling}
          options={[
            { value: "monthly", label: "Monthly" },
            { value: "annual", label: "Annual (Save 20%)" },
          ]}
        />
      </div>
    </div>
  );
}

function CheckboxInputDemo() {
  const [active, setActive] = useState(true);
  return (
    <div>
      <CheckboxInput
        label="Active"
        checked={active}
        onChange={setActive}
      />
    </div>
  );
}

function CheckboxGroupDemo() {
  const [channels, setChannels] = useState<Array<string | number>>(["email", "sms"]);
  return (
    <div style={{ maxWidth: 460 }}>
      <CheckboxGroupInput
        label="Notification channels"
        row
        options={[
          { value: "email", label: "Email" },
          { value: "sms", label: "SMS" },
          { value: "push", label: "Push" },
          { value: "webhook", label: "Webhook" },
        ]}
        value={channels}
        onChange={setChannels}
        helperText="Select one or more delivery channels."
      />
    </div>
  );
}

function DatePickerDemo() {
  const [date, setDate] = useState<Date | null>(new Date(2026, 3, 15));
  return (
    <div style={{ maxWidth: 320 }}>
      <DatePickerInput
        label="Launch date"
        value={date}
        onChange={setDate}
      />
    </div>
  );
}

function DateRangePickerDemo() {
  const [range, setRange] = useState<DateRangeValue>({
    start: new Date(2026, 3, 10),
    end: new Date(2026, 3, 24),
  });
  return (
    <div style={{ maxWidth: 360 }}>
      <DateRangePickerInput
        label="Promotion window"
        value={range}
        onChange={setRange}
      />
    </div>
  );
}

function DateTimePickerDemo() {
  const [value, setValue] = useState<DateTimeValue>({
    dateTime: new Date(2026, 3, 21, 10, 30),
    timezone: "America/New_York",
  });
  return (
    <div style={{ maxWidth: 580 }}>
      <DateTimePickerInput
        dateTimeLabel="Scheduled publish time"
        timezoneLabel="Timezone"
        layout="horizontal"
        value={value}
        onChange={setValue}
      />
    </div>
  );
}

function TimePickerDemo() {
  const [time, setTime] = useState<Date | null>(new Date(2026, 3, 21, 9, 30));
  return (
    <div style={{ maxWidth: 320 }}>
      <TimePickerInput
        label="Daily cutoff time"
        value={time}
        onChange={setTime}
        minutesStep={15}
      />
    </div>
  );
}

function SliderDemo() {
  const [single, setSingle] = useState<number | number[]>(65);
  const [range, setRange] = useState<number | number[]>([20, 80]);
  return (
    <div style={{ display: "grid", gap: 24, maxWidth: 460 }}>
      <SliderInput
        label="Discount threshold"
        value={single}
        onChange={setSingle}
        min={0}
        max={100}
        unit="%"
        helperText="Single-thumb percentage slider."
      />
      <SliderInput
        label="Price range"
        range
        value={range}
        onChange={setRange}
        min={0}
        max={200}
        step={5}
        unit="$"
        marks={[
          { value: 0, label: "$0" },
          { value: 100, label: "$100" },
          { value: 200, label: "$200" },
        ]}
        helperText="Dual-thumb range slider."
      />
    </div>
  );
}

function RatingDemo() {
  const [rating, setRating] = useState<number | null>(4);
  const [halfRating, setHalfRating] = useState<number | null>(3.5);
  return (
    <div style={{ display: "grid", gap: 18, maxWidth: 360 }}>
      <RatingInput
        label="Customer satisfaction"
        value={rating}
        onChange={setRating}
        helperText={rating ? `Selected: ${rating} / 5 stars` : "Click a star to rate"}
      />
      <RatingInput
        label="Product quality (half-star precision)"
        value={halfRating}
        onChange={setHalfRating}
        precision={0.5}
        helperText={halfRating ? `Selected: ${halfRating} / 5 stars` : "Click a star to rate"}
      />
    </div>
  );
}

function KeyValueDemo() {
  const [entries, setEntries] = useState<KeyValueEntry[]>([
    { key: "material", value: "100% Merino Wool" },
    { key: "origin", value: "Made in USA" },
  ]);
  return (
    <div style={{ width: "100%" }}>
      <KeyValueInput
        value={entries}
        onChange={setEntries}
        keyPlaceholder="Attribute"
        valuePlaceholder="Value"
      />
    </div>
  );
}

function KeyValueSelectDemo() {
  const [entries, setEntries] = useState<KeyValueEntry[]>([
    { key: "color", value: "emerald" },
  ]);
  return (
    <div style={{ width: "100%" }}>
      <KeyValueSelectInput
        label="Variant attributes"
        value={entries}
        onChange={setEntries}
        keyOptions={[
          { value: "color", label: "Color" },
          { value: "size", label: "Size" },
        ]}
        valueOptionsByKey={{
          color: [
            { value: "emerald", label: "Emerald" },
            { value: "charcoal", label: "Charcoal" },
          ],
          size: [
            { value: "s", label: "Small" },
            { value: "m", label: "Medium" },
            { value: "l", label: "Large" },
          ],
        }}
      />
    </div>
  );
}

function RichTextEditorDemo() {
  const [html, setHtml] = useState(
    "<h3>Shipping Policy</h3><p>Orders placed before <strong>2:00 PM</strong> ship the same business day.</p>",
  );
  return (
    <RichTextEditor
      value={html}
      onChange={setHtml}
      placeholder="Write formatted content..."
    />
  );
}

function NotesFieldDemo() {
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

function AddressFormDemo() {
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

export function buildPolyFormSections(): ShowcaseSection[] {
  return [
    {
      id: "introduction",
      group: "Getting Started",
      label: "Introduction",
      description: "What PolyForm is, what it is designed to solve, and how to start using its form renderer and standalone components.",
      icon: <InfoOutlinedIcon sx={{ fontSize: 18 }} />,
      items: [
        {
          id: "polyform-introduction-overview",
          name: "What PolyForm is and why it exists",
          description: "A reusable React and TypeScript toolkit for consistent, config-driven forms and standalone controls.",
          tags: ["Introduction", "React", "TypeScript", "Reusable Forms"],
          render: () => <IntroductionOverview />,
        },
        {
          id: "polyform-introduction-usage",
          name: "How to use PolyForm",
          description: "Install the package, import its stylesheet, define cards and fields, then connect your own form state.",
          tags: ["Getting Started", "PolyForm", "Field Config", "Standalone Components"],
          code: `import { useForm } from "react-hook-form";
import {
  FieldType,
  PolyForm,
  type FormCardConfig,
} from "@simplishelf/polyform";

type ContactValues = {
  company: string;
  email: string;
};

const cards: Array<FormCardConfig<ContactValues>> = [
  {
    header: "Contact details",
    subtitle: "Fields are described as data.",
    sections: [
      {
        fields: [
          { name: "company", label: "Company", required: true },
          { name: "email", label: "Email", type: FieldType.Email },
        ],
      },
    ],
  },
];

export function ContactForm() {
  const form = useForm<ContactValues>({
    defaultValues: { company: "", email: "" },
  });

  return (
    <PolyForm
      cards={cards}
      control={form.control}
      errors={form.formState.errors}
    />
  );
}`,
          render: () => <IntroductionSteps />,
        },
        {
          id: "polyform-form-workflow-demo",
          name: "Interactive form workflow",
          description: "Fill sample values, edit the form, submit its current state as JSON, and switch to a formatted read-only view.",
          tags: ["Demo", "Submit", "Test Data", "View Mode"],
          render: () => <ExampleFormDemo />,
        },
      ],
    },
    {
      id: "text-basic",
      group: "Form Controls",
      label: "Text & Basic Inputs",
      description: "Core single-line, multiline, email, password, phone, and currency dropdown inputs.",
      icon: <TextFieldsOutlinedIcon sx={{ fontSize: 18 }} />,
      verified: true,
      items: [
        {
          id: "text-field-input",
          name: "TextFieldInput",
          description: "Standardized 40px single-line and multiline text input.",
          tags: ["40px", "Text", "Multiline"],
          code: `import { useState } from "react";
import { TextFieldInput } from "@simplishelf/polyform";

export function CompanyNameField() {
  const [name, setName] = useState("Northstar Retail Group");
  return (
    <TextFieldInput
      label="Company name"
      placeholder="Enter company name"
      value={name}
      onChange={(e) => setName(e.target.value)}
      required
    />
  );
}`,
          render: () => <TextFieldDemo />,
        },
        {
          id: "password-input",
          name: "PasswordInput",
          description: "Secure password input with built-in show/hide visibility toggle.",
          tags: ["40px", "Password", "Toggle"],
          code: `import { useState } from "react";
import { PasswordInput } from "@simplishelf/polyform";

export function PasswordField() {
  const [password, setPassword] = useState("");
  return (
    <PasswordInput
      label="Password"
      placeholder="Create a password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
    />
  );
}`,
          render: () => <PasswordDemo />,
        },
        {
          id: "phone-input",
          name: "PhoneInput",
          description: "International phone input with searchable country flag picker and masking.",
          tags: ["40px", "Phone", "i18n"],
          code: `import { useState } from "react";
import { PhoneInput } from "@simplishelf/polyform";

export function PhoneField() {
  const [phone, setPhone] = useState("+14155552671");
  return (
    <PhoneInput
      label="Phone number"
      value={phone}
      onChange={(next) => setPhone(typeof next === "string" ? next : next?.target?.value ?? "")}
    />
  );
}`,
          render: () => <PhoneDemo />,
        },
        {
          id: "currency-input",
          name: "CurrencyInput",
          description: "Searchable currency selector popover matching PhoneInput interaction.",
          tags: ["40px", "Currency", "Popover"],
          code: `import { useState } from "react";
import { CurrencyInput } from "@simplishelf/polyform";

export function SettlementCurrency() {
  const [currency, setCurrency] = useState("USD");
  return (
    <CurrencyInput
      label="Settlement currency"
      value={currency}
      onChange={(e) => setCurrency(e.target.value)}
    />
  );
}`,
          render: () => <CurrencyDropdownDemo />,
        },
      ],
    },
    {
      id: "selection",
      group: "Form Controls",
      label: "Selection & Dropdowns",
      description: "Dropdowns, radios, checkboxes, chips, grouped lists, labels, and segmented tabs.",
      icon: <CheckBoxOutlinedIcon sx={{ fontSize: 18 }} />,
      verified: true,
      items: [
        {
          id: "multi-select-input",
          name: "MultiSelectInput",
          description: "Single-row (40px) white outlined dropdown with emerald checkboxes, pill chips, and +N overflow badge.",
          tags: ["Single-Row", "Emerald", "+N Badge"],
          code: `import { useState } from "react";
import { MultiSelectInput } from "@simplishelf/polyform";

export function PaymentGatewaysField() {
  const [value, setValue] = useState<Array<string | number>>([
    "stripe", "razorpay", "paypal", "gpay",
  ]);
  return (
    <MultiSelectInput
      label="Payment gateways"
      placeholder="Select gateways..."
      maxVisibleTags={2}
      options={[
        { value: "stripe", label: "Stripe" },
        { value: "razorpay", label: "Razorpay" },
        { value: "paypal", label: "PayPal" },
        { value: "gpay", label: "Google Pay" },
        { value: "applepay", label: "Apple Pay" },
        { value: "klarna", label: "Klarna" },
      ]}
      value={value}
      onChange={setValue}
    />
  );
}`,
          render: () => <MultiSelectDemo />,
        },
        {
          id: "select-input",
          name: "SelectInput",
          description: "Standardized 40px single-choice select dropdown.",
          tags: ["40px", "Dropdown"],
          code: `import { useState } from "react";
import { SelectInput } from "@simplishelf/polyform";

export function LeadStatusSelect() {
  const [status, setStatus] = useState("qualified");
  return (
    <SelectInput
      label="Lead status"
      options={[
        { value: "new", label: "New" },
        { value: "qualified", label: "Qualified" },
        { value: "proposal", label: "Proposal" },
        { value: "won", label: "Won" },
      ]}
      value={status}
      onChange={(event) => setStatus(String(event.target.value))}
    />
  );
}`,
          render: () => <SelectDemo />,
        },
        {
          id: "autocomplete-input",
          name: "AutocompleteInput",
          description: "Searchable single-value autocomplete matching the 40px input height.",
          tags: ["40px", "Searchable"],
          code: `import { useState } from "react";
import { AutocompleteInput } from "@simplishelf/polyform";

export function CountryAutocomplete() {
  const [country, setCountry] = useState("United States");
  return (
    <AutocompleteInput
      label="Country"
      options={[
        { value: "United States", label: "United States" },
        { value: "Canada", label: "Canada" },
        { value: "United Kingdom", label: "United Kingdom" },
      ]}
      value={country}
      onChange={(next) => setCountry(String(next ?? ""))}
    />
  );
}`,
          render: () => <AutocompleteDemo />,
        },
        {
          id: "choice-chip-group",
          name: "ChoiceChipGroupInput",
          description: "Single-choice interactive chip selector.",
          tags: ["Chips", "Accessible"],
          code: `import { useState } from "react";
import { ChoiceChipGroupInput } from "@simplishelf/polyform";

export function ShippingSpeedChips() {
  const [chip, setChip] = useState("standard");
  return (
    <ChoiceChipGroupInput
      ariaLabel="Shipping speed"
      color="#087d70"
      options={[
        { value: "economy", label: "Economy", backgroundColor: "#f0f9ff", textColor: "#0369a1", swatchColor: "#0284c7" },
        { value: "standard", label: "Standard", backgroundColor: "#eef8f3", textColor: "#087d70", swatchColor: "#087d70" },
        { value: "express", label: "Express", backgroundColor: "#fff7ed", textColor: "#c2410c", swatchColor: "#ea580c" },
        { value: "overnight", label: "Overnight", backgroundColor: "#f5f3ff", textColor: "#6d28d9", swatchColor: "#7c3aed" },
      ]}
      value={chip}
      onChange={(next) => setChip(String(next))}
    />
  );
}`,
          render: () => <ChoiceChipGroupDemo />,
        },
        {
          id: "grouped-choice-list",
          name: "GroupedChoiceListInput",
          description: "Grouped radio-style choice selector for categorized options.",
          tags: ["Grouped", "Radio"],
          code: `import { useState } from "react";
import { GroupedChoiceListInput } from "@simplishelf/polyform";

export function CarrierChoiceList() {
  const [grouped, setGrouped] = useState("fedex-ground");
  return (
    <GroupedChoiceListInput
      ariaLabel="Carrier service"
      groups={[
        { label: "FedEx", options: [{ value: "fedex-ground", label: "Ground (3–5 days)" }] },
        { label: "UPS", options: [{ value: "ups-ground", label: "UPS Ground (3–5 days)" }] },
      ]}
      value={grouped}
      onChange={setGrouped}
    />
  );
}`,
          render: () => <GroupedChoiceListDemo />,
        },
        {
          id: "segmented-tabs",
          name: "SegmentedTabsInput",
          description: "Accessible segmented tab toggle control.",
          tags: ["Tabs", "Toggle"],
          code: `import { useState } from "react";
import { SegmentedTabsInput } from "@simplishelf/polyform";

export function ViewModeTabs() {
  const [tab, setTab] = useState("overview");
  return (
    <SegmentedTabsInput
      ariaLabel="View tabs"
      options={[
        { value: "overview", label: "Overview" },
        { value: "specs", label: "Specifications" },
        { value: "inventory", label: "Inventory" },
      ]}
      value={tab}
      onChange={setTab}
    />
  );
}`,
          render: () => <SegmentedTabsDemo />,
        },
        {
          id: "lazy-autocomplete-input",
          name: "LazyAutocompleteInput",
          description: "Async paginated autocomplete with search filtering and incremental fetching.",
          tags: ["40px", "Async", "Paginated"],
          code: `import { useState } from "react";
import { LazyAutocompleteInput, type LazyOption } from "@simplishelf/polyform";

export function OwnerPicker() {
  const [selected, setSelected] = useState<string | number | null>(null);
  return (
    <LazyAutocompleteInput
      label="Account owner"
      placeholder="Search team members..."
      fetchOptions={async (search, start, pageSize) => ({
        options: [{ value: "1", label: "Avery Morgan" }],
        hasMore: false,
        totalCount: 1,
      })}
      pageSize={10}
      value={selected}
      onChange={(_e, next) => setSelected(next?.value ?? null)}
    />
  );
}`,
          render: () => <LazyAutocompleteDemo />,
        },
        {
          id: "radio-input",
          name: "RadioInput",
          description: "Standalone radio button control with optional label and disabled state.",
          tags: ["Radio", "Standalone"],
          code: `import { useState } from "react";
import { RadioInput } from "@simplishelf/polyform";

export function ShippingRadios() {
  const [selected, setSelected] = useState("express");
  return (
    <>
      <RadioInput label="Standard shipping" checked={selected === "standard"} onChange={() => setSelected("standard")} />
      <RadioInput label="Express shipping" checked={selected === "express"} onChange={() => setSelected("express")} />
    </>
  );
}`,
          render: () => <RadioInputDemo />,
        },
        {
          id: "radio-group-input",
          name: "RadioGroupInput",
          description: "Grouped radio selector supporting vertical and horizontal layouts.",
          tags: ["Radio", "Group"],
          code: `import { useState } from "react";
import { RadioGroupInput } from "@simplishelf/polyform";

export function PlanRadioGroup() {
  const [plan, setPlan] = useState<string | number>("pro");
  return (
    <RadioGroupInput
      value={plan}
      onChange={setPlan}
      options={[
        { value: "starter", label: "Starter — Free" },
        { value: "pro", label: "Pro — $29/mo" },
        { value: "enterprise", label: "Enterprise — Custom" },
      ]}
    />
  );
}`,
          render: () => <RadioGroupDemo />,
        },
        {
          id: "checkbox-input",
          name: "CheckboxInput",
          description: "A single controlled checkbox with a label.",
          tags: ["Checkbox", "Boolean"],
          code: `import { useState } from "react";
import { CheckboxInput } from "@simplishelf/polyform";

export function SimpleCheckbox() {
  const [active, setActive] = useState(true);
  return (
    <CheckboxInput
      label="Active"
      checked={active}
      onChange={setActive}
    />
  );
}`,
          render: () => <CheckboxInputDemo />,
        },
        {
          id: "checkbox-group-input",
          name: "CheckboxGroupInput",
          description: "Multi-selection checkbox group supporting row or stacked layouts.",
          tags: ["Checkbox", "Group", "Multi-Select"],
          code: `import { useState } from "react";
import { CheckboxGroupInput } from "@simplishelf/polyform";

export function ChannelsCheckboxGroup() {
  const [channels, setChannels] = useState<Array<string | number>>(["email", "sms"]);
  return (
    <CheckboxGroupInput
      label="Notification channels"
      row
      options={[
        { value: "email", label: "Email" },
        { value: "sms", label: "SMS" },
        { value: "push", label: "Push" },
        { value: "webhook", label: "Webhook" },
      ]}
      value={channels}
      onChange={setChannels}
    />
  );
}`,
          render: () => <CheckboxGroupDemo />,
        },
        {
          id: "toggle-switch",
          name: "GroupedToggleSwitch",
          description: "A simple list of independent toggle switches.",
          tags: ["Toggle", "Array"],
          code: `import { useState } from "react";
import { GroupedToggleSwitch } from "@simplishelf/polyform";

export function ToggleList() {
  const [values, setValues] = useState<Record<string, boolean>>({
    email: true,
    sms: false,
  });

  return (
    <GroupedToggleSwitch
      values={values}
      onChange={setValues}
      items={[
        { id: "email", label: "Email" },
        { id: "sms", label: "SMS" },
      ]}
    />
  );
}`,
          render: () => <ToggleSwitchDemo />,
        },
        {
          id: "grouped-checkbox-list",
          name: "GroupedCheckboxList",
          description: "A simple list of independent checkboxes.",
          tags: ["Checkboxes", "Array"],
          code: `import { useState } from "react";
import { GroupedCheckboxList } from "@simplishelf/polyform";

export function CheckboxList() {
  const [selectedIds, setSelectedIds] = useState<string[]>(["orders"]);

  return (
    <GroupedCheckboxList
      selectedIds={selectedIds}
      onChange={setSelectedIds}
      items={[
        { id: "orders", label: "Orders" },
        { id: "inventory", label: "Inventory" },
      ]}
    />
  );
}`,
          render: () => <CheckboxPermissionCardDemo />,
        },
      ],
    },
    {
      id: "date-time",
      group: "Form Controls",
      label: "Date & Time",
      description: "Date picker, date range calendar, date-time with timezone, and time picker.",
      icon: <CalendarMonthOutlinedIcon sx={{ fontSize: 18 }} />,
      verified: true,
      items: [
        {
          id: "date-picker-input",
          name: "DatePickerInput",
          description: "Standardized 40px date picker backed by MUI X Date Pickers.",
          tags: ["40px", "Date"],
          code: `import { useState } from "react";
import { DatePickerInput } from "@simplishelf/polyform";

export function LaunchDateField() {
  const [date, setDate] = useState<Date | null>(new Date(2026, 3, 15));
  return <DatePickerInput label="Launch date" value={date} onChange={setDate} />;
}`,
          render: () => <DatePickerDemo />,
        },
        {
          id: "date-range-picker-input",
          name: "DateRangePickerInput",
          description: "Popover calendar for selecting a highlighted start and end date range.",
          tags: ["Date Range", "Calendar"],
          code: `import { useState } from "react";
import { DateRangePickerInput, type DateRangeValue } from "@simplishelf/polyform";

export function PromoWindowPicker() {
  const [range, setRange] = useState<DateRangeValue>({
    start: new Date(2026, 3, 10),
    end: new Date(2026, 3, 24),
  });
  return <DateRangePickerInput label="Promotion window" value={range} onChange={setRange} />;
}`,
          render: () => <DateRangePickerDemo />,
        },
        {
          id: "date-time-picker-input",
          name: "DateTimePickerInput",
          description: "Combined date-time picker with searchable timezone autocomplete.",
          tags: ["Date & Time", "Timezone"],
          code: `import { useState } from "react";
import { DateTimePickerInput, type DateTimeValue } from "@simplishelf/polyform";

export function PublishTimePicker() {
  const [value, setValue] = useState<DateTimeValue>({
    dateTime: new Date(2026, 3, 21, 10, 30),
    timezone: "America/New_York",
  });
  return (
    <DateTimePickerInput
      dateTimeLabel="Scheduled publish time"
      timezoneLabel="Timezone"
      layout="horizontal"
      value={value}
      onChange={setValue}
    />
  );
}`,
          render: () => <DateTimePickerDemo />,
        },
        {
          id: "time-picker-input",
          name: "TimePickerInput",
          description: "Time-of-day picker with configurable minute step and 12h/24h format.",
          tags: ["40px", "Time"],
          code: `import { useState } from "react";
import { TimePickerInput } from "@simplishelf/polyform";

export function CutoffTimePicker() {
  const [time, setTime] = useState<Date | null>(new Date(2026, 3, 21, 9, 30));
  return <TimePickerInput label="Daily cutoff time" value={time} onChange={setTime} minutesStep={15} />;
}`,
          render: () => <TimePickerDemo />,
        },
      ],
    },
    {
      id: "numeric-visual",
      group: "Form Controls",
      label: "Numeric & Visual Inputs",
      description: "Currency, stepper, slider, rating, search, color, and emoji text inputs.",
      icon: <PaletteOutlinedIcon sx={{ fontSize: 18 }} />,
      verified: true,
      items: [
        {
          id: "currency-number-input",
          name: "CurrencyNumberInput",
          description: "Formatted numeric amount field with aligned currency flag and symbol.",
          tags: ["Currency", "Formatted"],
          code: `import { useState } from "react";
import { CurrencyNumberInput } from "@simplishelf/polyform";

const CURRENCIES = [
  { code: "USD", label: "US Dollar", flag: "🇺🇸", symbol: "$" },
  { code: "EUR", label: "Euro", flag: "🇪🇺", symbol: "€" },
  { code: "GBP", label: "British Pound", flag: "🇬🇧", symbol: "£" },
  { code: "INR", label: "Indian Rupee", flag: "🇮🇳", symbol: "₹" },
  { code: "JPY", label: "Japanese Yen", flag: "🇯🇵", symbol: "¥" },
  { code: "CAD", label: "Canadian Dollar", flag: "🇨🇦", symbol: "CA$" },
] as const;

export function MultiCurrencyInputs() {
  const [values, setValues] = useState<Record<string, string>>({
    USD: "189.50",
    EUR: "174.00",
    GBP: "149.99",
    INR: "15800",
    JPY: "28500",
    CAD: "259.00",
  });
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
      {CURRENCIES.map(({ code, label, flag, symbol }) => (
        <CurrencyNumberInput
          key={code}
          label={\`\${label} (\${code})\`}
          currency={code}
          flag={flag}
          symbol={symbol}
          value={values[code]}
          onChange={(event) => setValues((prev) => ({ ...prev, [code]: event.target.value }))}
        />
      ))}
    </div>
  );
}`,
          render: () => <CurrencyDemo />,
        },
        {
          id: "number-stepper-input",
          name: "NumberStepperInput",
          description: "Bounded numeric entry with increment and decrement buttons.",
          tags: ["Stepper", "Numeric"],
          code: `import { useState } from "react";
import { NumberStepperInput } from "@simplishelf/polyform";

export function QuantityStepper() {
  const [qty, setQty] = useState(4);
  return <NumberStepperInput value={qty} min={1} max={100} onChange={setQty} />;
}`,
          render: () => <StepperDemo />,
        },
        {
          id: "search-input",
          name: "SearchInput",
          description: "Controlled search input with clear button.",
          tags: ["Search", "Filter"],
          code: `import { useState } from "react";
import { SearchInput } from "@simplishelf/polyform";

export function SearchExamples() {
  const [query, setQuery] = useState("Alpine Jacket");
  return (
    <div style={{ display: "grid", gap: 14, maxWidth: 420 }}>
      <SearchInput
        value={query}
        onChange={setQuery}
        placeholder="Search products, SKUs, or brands..."
        onClear={() => setQuery("")}
      />
      <SearchInput
        value={query}
        onChange={setQuery}
        placeholder="Search customers or leads..."
        searchButtonLabel="Search"
        minCharacters={2}
        onSearch={() => console.log("Search:", query)}
        onClear={() => setQuery("")}
      />
      <SearchInput
        size="medium"
        value={query}
        onChange={setQuery}
        placeholder="Order ID or tracking (press Enter)"
        onEnter={() => console.log("Enter:", query)}
      />
      <SearchInput value="Northstar" onChange={() => undefined} isLoading onSearch={() => undefined} />
      <SearchInput value="" onChange={() => undefined} disabled placeholder="Search disabled..." />
    </div>
  );
}`,
          render: () => <SearchDemo />,
        },
        {
          id: "search-bar-field",
          name: "SearchBarField",
          description: "Full-width catalog search bar with leading icon and solid emerald Search button.",
          tags: ["Search", "Bar", "CTA"],
          code: `import { useState } from "react";
import { SearchBarField } from "@simplishelf/polyform";

export function CatalogSearch() {
  const [query, setQuery] = useState("");
  return <SearchBarField value={query} onChange={setQuery} onSearch={(q) => console.log(q)} />;
}`,
          render: () => <SearchBarFieldDemo />,
        },
        {
          id: "color-picker-input",
          name: "ColorPickerInput",
          description: "Color string field with live swatch and native color picker.",
          tags: ["Color", "Hex"],
          code: `import { useState } from "react";
import { ColorPickerInput } from "@simplishelf/polyform";

export function BrandColorField() {
  const [color, setColor] = useState("#087d70");
  return <ColorPickerInput label="Brand color" value={color} onChange={setColor} />;
}`,
          render: () => <ColorPickerDemo />,
        },
        {
          id: "slider-input",
          name: "SliderInput",
          description: "Single-value and dual-thumb range slider with units, marks, and live value badge.",
          tags: ["Slider", "Range"],
          code: `import { useState } from "react";
import { SliderInput } from "@simplishelf/polyform";

export function PriceRangeSlider() {
  const [range, setRange] = useState<number | number[]>([20, 80]);
  return (
    <SliderInput
      label="Price range"
      range
      value={range}
      onChange={setRange}
      min={0}
      max={200}
      step={5}
      unit="$"
    />
  );
}`,
          render: () => <SliderDemo />,
        },
        {
          id: "rating-input",
          name: "RatingInput",
          description: "Accessible star rating control supporting whole and fractional precision.",
          tags: ["Rating", "Stars"],
          code: `import { useState } from "react";
import { RatingInput } from "@simplishelf/polyform";

export function SatisfactionRating() {
  const [rating, setRating] = useState<number | null>(4);
  return <RatingInput label="Customer satisfaction" value={rating} onChange={setRating} />;
}`,
          render: () => <RatingDemo />,
        },
        {
          id: "emoji-text-input",
          name: "EmojiTextInput",
          description: "Text field with searchable full emoji picker and cursor-aware insertion.",
          tags: ["Emoji", "Text"],
          code: `import { useState } from "react";
import { EmojiTextInput } from "@simplishelf/polyform";

export function StatusNoteField() {
  const [text, setText] = useState("Ready for dispatch 🚀");
  return <EmojiTextInput label="Status note" value={text} onChange={setText} maxLength={120} />;
}`,
          render: () => <EmojiTextDemo />,
        },
        {
          id: "emoji-picker",
          name: "EmojiPickerInput",
          description: "Standalone searchable emoji picker backed by PolyForm's local Unicode emoji-data.json (3,964 emojis, 9 categories, zero external dependency).",
          tags: ["Emoji", "Picker", "3,964 Emojis"],
          code: `import { useState } from "react";
import { EmojiPickerInput } from "@simplishelf/polyform";

export function ReactionPicker() {
  const [emoji, setEmoji] = useState("🚀");
  return <EmojiPickerInput label="Pick an emoji" value={emoji} onChange={(next) => setEmoji(next)} />;
}`,
          render: () => <EmojiPickerDemo />,
        },
        {
          id: "icon-picker",
          name: "IconPicker",
          description: "Standalone searchable inline-SVG icon picker backed by PolyForm's local icons.json (260 icons, 10 categories, zero @mui/icons-material dependency).",
          tags: ["Icons", "SVG Picker", "260 Icons"],
          code: `import { useState } from "react";
import { IconPicker } from "@simplishelf/polyform";

export function NavIconPicker() {
  const [iconName, setIconName] = useState("ShoppingCartOutlined");
  return <IconPicker label="Pick an icon" value={iconName} onChange={(name) => setIconName(name)} />;
}`,
          render: () => <IconPickerDemo />,
        },
      ],
    },
    {
      id: "key-value",
      group: "Form Controls",
      label: "Key-Value & Structured",
      description: "Dynamic key-value pair and dropdown-constrained attribute editors.",
      icon: <DataObjectOutlinedIcon sx={{ fontSize: 18 }} />,
      verified: true,
      items: [
        {
          id: "key-value-input",
          name: "KeyValueInput",
          description: "Add, edit, and remove free-form key/value attribute pairs.",
          tags: ["Key-Value", "Dynamic"],
          code: `import { useState } from "react";
import { KeyValueInput, type KeyValueEntry } from "@simplishelf/polyform";

export function SpecsEditor() {
  const [entries, setEntries] = useState<KeyValueEntry[]>([
    { key: "material", value: "100% Merino Wool" },
  ]);
  return <KeyValueInput value={entries} onChange={setEntries} />;
}`,
          render: () => <KeyValueDemo />,
        },
        {
          id: "key-value-select-input",
          name: "KeyValueSelectInput",
          description: "Dynamic key/value pair editor with dependent dropdown options per key.",
          tags: ["Key-Value", "Dropdown"],
          code: `import { useState } from "react";
import { KeyValueSelectInput, type KeyValueEntry } from "@simplishelf/polyform";

export function VariantAttributesEditor() {
  const [entries, setEntries] = useState<KeyValueEntry[]>([{ key: "color", value: "emerald" }]);
  return (
    <KeyValueSelectInput
      label="Variant attributes"
      value={entries}
      onChange={setEntries}
      keyOptions={[{ value: "color", label: "Color" }, { value: "size", label: "Size" }]}
      valueOptionsByKey={{
        color: [{ value: "emerald", label: "Emerald" }],
        size: [{ value: "m", label: "Medium" }],
      }}
    />
  );
}`,
          render: () => <KeyValueSelectDemo />,
        },
      ],
    },
    {
      id: "uploads",
      group: "Form Controls",
      label: "Uploads & Media",
      description: "Drag-and-drop file upload and multi-slot image upload components.",
      icon: <CloudUploadOutlinedIcon sx={{ fontSize: 18 }} />,
      verified: true,
      items: [
        {
          id: "logo-upload-input",
          name: "LogoUploadInput",
          description: "Dashed logo & avatar upload bar exported from @simplishelf/polyform and reused directly by OpsCards (AddEditLead, AddEditWebTemplate, CompanySettingsForm).",
          tags: ["Logo", "Avatar", "Shared"],
          code: `import { useState } from "react";
import { LogoUploadInput } from "@simplishelf/polyform";

export function CompanyLogoUploader() {
  const [logoUrl, setLogoUrl] = useState("");
  return (
    <LogoUploadInput
      value={logoUrl}
      onChange={setLogoUrl}
      label="Company logo / icon"
      helperText="PNG, JPG, or SVG · Recommended 150×150px"
    />
  );
}`,
          render: () => <LogoUploadDemo />,
        },
        {
          id: "image-slots-upload",
          name: "ImageSlotsUpload",
          description: "Fixed 12-slot product gallery uploader arranged in a max 3-column grid with required slot indicators.",
          tags: ["Gallery", "12 Slots", "3 Columns"],
          code: `import { useState } from "react";
import { ImageSlotsUpload } from "@simplishelf/polyform";

const SLOTS = [
  { label: "Main", required: true },
  ...Array.from({ length: 11 }, (_, idx) => ({ label: \`Additional \${idx + 1}\` })),
];

export function ProductSlots() {
  const [slots, setSlots] = useState<string[]>(Array(12).fill(""));
  return (
    <ImageSlotsUpload
      headerLabel="Product images (12 slots)"
      slots={SLOTS}
      values={slots}
      onChange={setSlots}
    />
  );
}`,
          render: () => <ImageSlotsDemo />,
        },
        {
          id: "multiple-image-upload-input",
          name: "MultipleImageUploadInput",
          description: "Batch image upload control storing previews as Record<filename, dataUrl> with per-image removal.",
          tags: ["Batch Upload", "Previews"],
          code: `import { useState } from "react";
import { MultipleImageUploadInput } from "@simplishelf/polyform";

export function BatchImageUploader() {
  const [images, setImages] = useState<Record<string, string>>({});
  return (
    <MultipleImageUploadInput
      value={images}
      onChange={setImages}
      maxFiles={8}
      maxSizeMB={5}
    />
  );
}`,
          render: () => <MultipleImageUploadDemo />,
        },
        {
          id: "multiple-file-upload-input",
          name: "MultipleFileUploadInput",
          description: "Multi-file upload control displaying file names, formatted sizes, and per-file removal.",
          tags: ["Files", "PDF / CSV"],
          code: `import { useState } from "react";
import { MultipleFileUploadInput } from "@simplishelf/polyform";

export function DocumentsUploader() {
  const [files, setFiles] = useState<File[]>([]);
  return (
    <MultipleFileUploadInput
      label=""
      value={files}
      onChange={setFiles}
      accept=".pdf,.csv,.xlsx"
      maxFiles={5}
      maxSizeMB={10}
    />
  );
}`,
          render: () => <MultipleFileUploadDemo />,
        },
        {
          id: "file-upload-cards",
          name: "FileUploadCards",
          description: "Uploaded file cards with type icon, extension pill, Download button, Delete button, and Browse Files dropzone.",
          tags: ["Files", "Download", "Delete"],
          code: `import { useState } from "react";
import { FileUploadCards, type UploadedFileCardItem } from "@simplishelf/polyform";

export function EvidenceUploader() {
  const [files, setFiles] = useState<UploadedFileCardItem[]>([]);
  return (
    <FileUploadCards
      title="Other evidence"
      files={files}
      onDelete={(id) => setFiles((prev) => prev.filter((f) => f.id !== id))}
    />
  );
}`,
          render: () => <FileUploadCardsDemo />,
        },
      ],
    },
    {
      id: "editors",
      group: "Editors & Messaging",
      label: "Editors & Form Helpers",
      description: "CodeMirror code editor, TipTap rich text editor, notes field, and structured address controller.",
      icon: <CodeOutlinedIcon sx={{ fontSize: 18 }} />,
      verified: true,
      items: [
        {
          id: "code-editor-input",
          name: "CodeEditorInput",
          description: "CodeMirror-backed code editor supporting TypeScript, JavaScript, Python, Java, C/C++, Go, Rust, PHP, SQL, JSON, YAML, XML, HTML, CSS, SCSS, and Markdown with Prettier formatting.",
          tags: ["CodeMirror", "Syntax"],
          code: `import { useState } from "react";
import { CodeEditorInput } from "@simplishelf/polyform";

export function HtmlSnippetEditor() {
  const [code, setCode] = useState("<h1>Hello PolyForm</h1>");
  return (
    <CodeEditorInput
      language="html"
      value={code}
      onChange={setCode}
      maxHeight="260px"
    />
  );
}`,
          render: () => <CodeEditorDemo />,
        },
        {
          id: "rich-text-editor",
          name: "RichTextEditor",
          description: "Full-featured MUI + TipTap rich text editor with visual, HTML, and Markdown modes.",
          tags: ["TipTap", "HTML", "Markdown"],
          code: `import { useState } from "react";
import { RichTextEditor } from "@simplishelf/polyform";

export function DescriptionEditor() {
  const [html, setHtml] = useState("<p>Hello world</p>");
  return <RichTextEditor value={html} onChange={setHtml} />;
}`,
          render: () => <RichTextEditorDemo />,
        },
        {
          id: "notes-field",
          name: "NotesField",
          description: "Reusable react-hook-form multiline notes field with validation and configurable rows.",
          tags: ["RHF", "Multiline"],
          code: `import { useForm } from "react-hook-form";
import { NotesField } from "@simplishelf/polyform";

export function DeliveryNotes() {
  const { control, formState: { errors } } = useForm({ defaultValues: { notes: "" } });
  return <NotesField name="notes" control={control} errors={errors} label="Delivery notes" rows={3} />;
}`,
          render: () => <NotesFieldDemo />,
        },
        {
          id: "address-form-controller",
          name: "AddressFormController",
          description: "Complete cascading country, state, city, street, postal code, and address-type form controller.",
          tags: ["RHF", "Address", "Cascading"],
          code: `import { useForm } from "react-hook-form";
import { AddressFormController, type AddressableFormValues } from "@simplishelf/polyform";

export function ShippingAddressForm() {
  const { control, formState: { errors }, setValue, trigger } = useForm<AddressableFormValues>({
    defaultValues: { address: { streetAddress: "", city: "", state: "", postalCode: "", country: "United States", addressType: "Warehouse" } },
  });
  return <AddressFormController name="address" control={control} errors={errors} setValue={setValue} trigger={trigger} />;
}`,
          render: () => <AddressFormDemo />,
        },
      ],
    },
    {
      id: "navigation",
      group: "UI & Commerce",
      label: "Navigation",
      description: "Reusable application shells, sidebars, project trees, and responsive tab navigation.",
      icon: <AppsOutlinedIcon sx={{ fontSize: 18 }} />,
      verified: true,
      items: [
        {
          id: "polyform-navigation",
          name: "PolyFormNavigation",
          description: "Configurable application header and collapsible sidebar with route callbacks, profile actions, badges, and theme tokens.",
          tags: ["Application shell", "Sidebar", "Header", "Responsive"],
          code: `import { PolyFormNavigation } from "@simplishelf/polyform/navigation";

export function WorkspaceLayout() {
  return (
    <PolyFormNavigation
      brand={{ name: "Northstar", mark: "N" }}
      labels={{ navigation: "Workspace", collapse: "Collapse navigation", expand: "Expand navigation", brandMarkAlt: "Northstar" }}
      sections={[{ id: "workspace", label: "Workspace", entries: [
        { id: "home", label: "Overview", icon: "dashboard" },
        { id: "customers", label: "Customers", icon: "users", count: 24 },
      ] }]}
      activeEntryId="home"
      onNavigate={(entry) => console.log("Navigate to", entry.id)}
      topBar={{ actions: [{ id: "messages", label: "Messages", icon: "messages", count: 3 }] }}
    >
      <main>Page content</main>
    </PolyFormNavigation>
  );
}`,
          render: () => <PolyFormNavigationDemo />,
        },
        {
          id: "feature-sidebar-navigation",
          name: "FeatureSidebarNavigation",
          description: "Grouped feature navigation with an optional introduction item, reviewed status, counts, and quick links.",
          tags: ["Sidebar", "Grouped", "Status"],
          code: `import { useState } from "react";
import { FeatureSidebarNavigation } from "@simplishelf/polyform/navigation";

export function ComponentSidebar() {
  const [active, setActive] = useState("text-inputs");
  return (
    <FeatureSidebarNavigation
      introduction={{ id: "intro", label: "Introduction", reviewed: true }}
      sections={[{ id: "forms", label: "Form controls", entries: [
        { id: "text-inputs", label: "Text inputs", count: 4, reviewed: true },
        { id: "selection", label: "Selection controls", count: 13 },
      ] }]}
      activeEntryId={active}
      labels={{ navigation: "Components", featureModules: "Components", inThisFeature: "Quick links" }}
      onNavigate={(entry) => setActive(entry.id)}
    />
  );
}`,
          render: () => <FeatureSidebarNavigationDemo />,
        },
        {
          id: "email-template-sidebar-navigation",
          name: "EmailTemplateSidebarNavigation",
          description: "Accessible grouped navigation for caller-provided email or receipt templates.",
          tags: ["Sidebar", "Templates", "Grouped"],
          code: `import { useState } from "react";
import { EmailTemplateSidebarNavigation } from "@simplishelf/polyform/navigation";

export function TemplateNavigation() {
  const [selectedId, setSelectedId] = useState("welcome");
  return (
    <EmailTemplateSidebarNavigation
      data={{ groups: [{ id: "account", label: "Account", templates: [
        { id: "welcome", label: "Welcome email" },
        { id: "reset", label: "Password reset" },
      ] }] }}
      labels={{ title: "Templates", navigation: "Email templates", empty: "No templates." }}
      selectedId={selectedId}
      onSelect={setSelectedId}
    />
  );
}`,
          render: () => <EmailTemplateSidebarNavigationDemo />,
        },
        {
          id: "website-project-sidebar-navigation",
          name: "WebsiteProjectSidebarNavigation",
          description: "Builds a selectable file tree from folder and file paths, with controlled expansion, custom icons, actions, and footer content.",
          tags: ["Sidebar", "File tree", "Project"],
          code: `import { useState } from "react";
import { WebsiteProjectSidebarNavigation } from "@simplishelf/polyform/navigation";

export function ProjectFiles() {
  const [selectedPath, setSelectedPath] = useState<string | null>("src/App.tsx");
  return (
    <WebsiteProjectSidebarNavigation
      data={{ folders: ["src", "src/components"], files: [
        { path: "src/App.tsx" },
        { path: "src/components/Header.tsx" },
      ] }}
      labels={{ title: "Project files", navigation: "Project files", empty: "No files." }}
      selectedPath={selectedPath}
      defaultExpandedFolders={["src"]}
      onSelect={setSelectedPath}
      actions={[{ id: "new-file", label: "New file", icon: <span aria-hidden="true">＋</span>, onClick: () => console.log("Create file") }]}
    />
  );
}`,
          render: () => <WebsiteProjectSidebarNavigationDemo />,
        },
        {
          id: "horizontal-tabs-navigation",
          name: "HorizontalTabsNavigation",
          description: "Evenly fills available width, scrolls horizontally when tabs overflow, and supports arrow-key tab navigation.",
          tags: ["Tabs", "Icons", "Scrollable", "Keyboard"],
          code: `import { useState } from "react";
import { HorizontalTabsNavigation } from "@simplishelf/polyform/navigation";

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "members", label: "Members", badge: 8 },
  { id: "security", label: "Security" },
];

export function WorkspaceTabs() {
  const [selectedId, setSelectedId] = useState("overview");
  return <HorizontalTabsNavigation tabs={tabs} ariaLabel="Workspace sections" selectedId={selectedId} onSelect={setSelectedId} />;
}`,
          render: () => <HorizontalTabsNavigationDemo />,
        },
        {
          id: "nav-tab-buttons",
          name: "NavTabButtons",
          description: "Full-width tab buttons with optional icons and badges and horizontal scrolling when the row overflows.",
          tags: ["Tabs", "Navigation", "Icons", "Scrollable"],
          code: `import { useState } from "react";
import { NavTabButtons, type NavTabItem } from "@simplishelf/polyform";

const items: readonly NavTabItem[] = [
  { id: "integrations", label: "Integrations", badge: "6/18" },
  { id: "company", label: "Company profile" },
  { id: "security", label: "Security" },
];

export function SettingsTabs() {
  const [active, setActive] = useState("integrations");
  return <NavTabButtons ariaLabel="Workspace settings" activeId={active} onChange={setActive} items={items} />;
}`,
          render: () => <NavTabButtonsDemo />,
        },
      ],
    },
    {
      id: "table-components",
      group: "UI & Commerce",
      label: "Table Components",
      description: "Reusable controls for filtering and navigating tabular data.",
      icon: <TableChartOutlinedIcon sx={{ fontSize: 18 }} />,
      verified: true,
      items: [
        {
          id: "and-or-filter-builder",
          name: "AndOrFilterBuilder",
          description: "Build nested filters and preview SQL that updates its projection, WHERE clause, and required joins as the conditions change.",
          tags: ["Tables", "Filtering", "AND", "OR", "Nested Groups", "SQL"],
          code: `import { useState } from "react";
import {
  AndOrFilterBuilder,
  buildFilterSql,
  type PolyFormFilterField,
  type PolyFormFilterModel,
} from "@simplishelf/polyform";

const columns: PolyFormFilterField[] = [
  { field: "user.email", headerName: "Email", type: "string" },
  { field: "product.title", headerName: "Product title", type: "string" },
];
const sqlColumns = [
  { field: "user.email", expression: "u.email", tableAlias: "u", type: "string" },
  { field: "product.title", expression: "p.title", tableAlias: "p", type: "string" },
];
const joins = [
  { alias: "o", table: "orders", on: "o.user_id = u.id" },
  { alias: "oi", table: "order_items", on: "oi.order_id = o.id", requires: ["o"] },
  { alias: "p", table: "products", on: "p.id = oi.product_id", requires: ["oi"] },
];

export function OrderFilters() {
  const [filter, setFilter] = useState<PolyFormFilterModel>({
    items: [],
    logicOperator: "and",
  });

  return (
    <>
      <AndOrFilterBuilder columns={columns} value={filter} onChange={setFilter} showLivePreview />
      <pre>{buildFilterSql(filter, {
        from: { table: "users", alias: "u" },
        columns: sqlColumns,
        selectedFields: ["user.email"],
        joins,
        orderBy: ["u.email ASC"],
      })}</pre>
    </>
  );
}`,
          render: () => <AndOrFilterBuilderDemo />,
        },
        {
          id: "saved-views-navigation",
          name: "SavedViewsNavigation",
          description: "A complete saved-view sidebar with all-data selection, add and edit dialogs, nested AND/OR filters, and delete actions.",
          tags: ["Tables", "Views", "Navigation", "CRUD", "Filtering"],
          code: `import { useState } from "react";
import {
  SavedViewsNavigation,
  type PolyFormFilterField,
  type PolyFormSavedView,
} from "@simplishelf/polyform/tables";

const columns: PolyFormFilterField[] = [
  { field: "status", headerName: "Status", type: "string" },
  { field: "total", headerName: "Order total", type: "number" },
  { field: "customer.verified", headerName: "Customer verified", type: "boolean" },
];

export function SavedViews() {
  const [views, setViews] = useState<PolyFormSavedView[]>([]);
  const [selectedViewId, setSelectedViewId] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingView, setEditingView] = useState<PolyFormSavedView | null>(null);

  return (
    <SavedViewsNavigation
      columns={columns}
      views={views}
      selectedViewId={selectedViewId}
      dialogOpen={dialogOpen}
      initialView={editingView}
      onDialogOpenChange={setDialogOpen}
      onAdd={() => { setEditingView(null); setDialogOpen(true); }}
      onEdit={(view) => { setEditingView(view); setDialogOpen(true); }}
      onSelect={(view) => setSelectedViewId(view?.id ?? null)}
      onSave={(draft, original) => {
        if (original) {
          setViews((current) => current.map((view) => view.id === original.id ? { ...original, ...draft } : view));
          setEditingView(null);
          return;
        }
        const created = { id: crypto.randomUUID(), ...draft };
        setViews((current) => [...current, created]);
        setSelectedViewId(created.id);
        setEditingView(null);
      }}
      onDelete={(view) => {
        setViews((current) => current.filter((item) => item.id !== view.id));
        if (selectedViewId === view.id) setSelectedViewId(null);
      }}
    />
  );
}`,
          render: () => <SavedViewsNavigationDemo />,
        },
        {
          id: "pagination-component",
          name: "PaginationComponent",
          description: "Rows-per-page selector, visible item range, and outlined page navigation styled like the grid footer.",
          tags: ["Tables", "Pagination", "Navigation"],
          code: `import { useState } from "react";
import { PaginationComponent } from "@simplishelf/polyform";

export function ProductPagination() {
  const [page, setPage] = useState(2);
  const [pageSize, setPageSize] = useState(25);
  return (
    <PaginationComponent
      totalItems={142}
      pageSize={pageSize}
      currentPage={page}
      itemLabel="products"
      onPageChange={(_event, nextPage) => setPage(nextPage)}
      onPageSizeChange={(nextPageSize) => {
        setPageSize(nextPageSize);
        setPage(1);
      }}
    />
  );
}`,
          render: () => <PaginationDemo />,
        },
      ],
    },
    {
      id: "buttons",
      group: "UI & Commerce",
      label: "Buttons & Wallets",
      description: "Standardized buttons, action bars, and payment wallet buttons.",
      icon: <SmartButtonOutlinedIcon sx={{ fontSize: 18 }} />,
      verified: true,
      items: [
        {
          id: "button-showcase",
          name: "Buttons, Actions & Wallets",
          description: "Filled, outlined, text, icon-only, grid toolbar, payment wallet, and test fill button examples in one place.",
          tags: ["Buttons", "Variants", "Icons", "Toolbar", "Wallets", "Test Data"],
          code: `import {
  ApplePayButton,
  BlueButton,
  GooglePayButton,
  GridActionBar,
  GridActionButton,
  IconButton,
  KlarnaButton,
  LinkButton,
  PayPalButton,
  PaymentWalletGroup,
  PolyFormButton,
  PolyFormPressable,
  PolyFormTestFillButton,
  RedButton,
  RazorpayButton,
} from "@simplishelf/polyform";
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import SaveOutlinedIcon from "@mui/icons-material/SaveOutlined";

export function ButtonExamples({ fillForm }: { fillForm: () => void | Promise<void> }) {
  return (
    <>
      <PolyFormButton startIcon={<SaveOutlinedIcon />}>Save</PolyFormButton>
      <BlueButton variant="outlined" color="inherit">Neutral border</BlueButton>
      <BlueButton variant="outlined" color="success">Green border</BlueButton>
      <RedButton variant="outlined">Danger border</RedButton>
      <LinkButton variant="text">View details</LinkButton>
      <IconButton aria-label="Add" sx={{ border: "1px solid currentColor" }}>
        <AddOutlinedIcon />
      </IconButton>
      <GridActionBar>
        <GridActionButton appearance="secondary">Export CSV</GridActionButton>
        <GridActionButton appearance="utility">Refresh</GridActionButton>
        <GridActionButton appearance="primary">Add item</GridActionButton>
      </GridActionBar>
      <PaymentWalletGroup>
        <ApplePayButton onClick={() => undefined} />
        <GooglePayButton onClick={() => undefined} />
        <PayPalButton onClick={() => undefined} />
        <KlarnaButton onClick={() => undefined} />
        <RazorpayButton onClick={() => undefined} />
      </PaymentWalletGroup>
      <PolyFormPressable onPress={() => undefined}>Pressable</PolyFormPressable>
      <PolyFormTestFillButton onFill={fillForm} />
    </>
  );
}`,
          render: () => <ButtonsShowcase />,
        },
        {
          id: "logo-button-grid",
          name: "LogoButtonGrid",
          description: "Grid of selectable provider cards. Titles, subtitles, logos, colors, and connection state are all supplied through item props.",
          tags: ["Logos", "Cards", "Integrations"],
          code: `import { useState } from "react";
import { LogoButtonGrid, type LogoButtonItem } from "@simplishelf/polyform";

const items: readonly LogoButtonItem[] = [
  { id: "stripe", title: "Stripe", subtitle: "Payment Gateway", logo: "S", logoBg: "#635bff", connected: true },
  { id: "razorpay", title: "Razorpay", subtitle: "Payment Gateway", logo: "R", logoBg: "#0c2451", connected: true },
  { id: "paypal", title: "PayPal", subtitle: "Payment Gateway", logo: "P", logoBg: "#003087", connected: false },
  { id: "brevo", title: "Brevo", subtitle: "Transactional Email", logo: "B", logoBg: "#0b3d2e", connected: true },
  { id: "shippo", title: "Shippo", subtitle: "Shipping Rates", logo: "Sp", logoBg: "#155e4b", connected: true },
  { id: "groq", title: "Groq Cloud", subtitle: "AI API Provider", logo: "G", logoBg: "#c2410c", connected: true },
];

export function ProviderPicker() {
  const [selected, setSelected] = useState("stripe");
  return (
    <LogoButtonGrid
      items={items}
      selectedId={selected}
      onSelect={setSelected}
    />
  );
}`,
          render: () => <LogoButtonGridDemo />,
        },
      ],
    },
    {
      id: "payments",
      group: "UI & Commerce",
      label: "Payments",
      description: "Interactive payment components for collecting card details and selecting saved payment methods.",
      icon: <CreditCardOutlinedIcon sx={{ fontSize: 18 }} />,
      verified: true,
      items: [
        {
          id: "credit-card-payment-form",
          name: "CreditCardPaymentForm",
          description: "Live card preview adapts to Visa, Mastercard, Amex, Discover, JCB, Diners Club, UnionPay, and Maestro. CVC and complete billing address fields are included.",
          tags: ["Payments", "Card Form", "Live Preview"],
          code: `import { useState } from "react";
import { CreditCardPaymentForm } from "@simplishelf/polyform";

export function PaymentMethodForm() {
  const [card, setCard] = useState({
    cardholderName: "Alex Vance",
    cardNumber: "4111 1111 1111 1111",
    expiration: "12/28",
    cvc: "123",
    firstName: "Alex",
    lastName: "Vance",
    billingAddress: {
      streetAddress: "123 Market Street",
      streetAddress2: "Suite 400",
      city: "San Francisco",
      state: "California",
      postalCode: "94105",
      country: "United States",
    },
  });
  return <CreditCardPaymentForm value={card} onChange={setCard} />;
}`,
          render: () => <CreditCardPaymentFormDemo />,
        },
        {
          id: "express-checkout",
          name: "ExpressCheckout",
          description: "Composable saved-payment selection with caller-supplied data, labels, and new-method content.",
          tags: ["Payments", "Saved Methods", "Composable"],
          code: `import { useState } from "react";
import {
  CreditCardPaymentForm,
  ExpressCheckout,
  type CreditCardPaymentFormValue,
  type ExpressCheckoutSavedPaymentMethod,
} from "@simplishelf/polyform";

const savedMethods: ExpressCheckoutSavedPaymentMethod[] = [
  { id: "visa-42", cardBrand: "VISA", brandLabel: "Visa", last4: "4242", isDefault: true },
  { id: "amex-06", cardBrand: "AMEX", brandLabel: "American Express", last4: "8106" },
];

export function PaymentMethodSelector() {
  const [selectedId, setSelectedId] = useState<number | string | null>("visa-42");
  const [card, setCard] = useState<CreditCardPaymentFormValue>({
    cardholderName: "", cardNumber: "", expiration: "", cvc: "",
    billingAddress: {
      streetAddress: "", city: "", state: "", postalCode: "", country: "United States",
    },
  });

  return (
    <ExpressCheckout
      heading="Payment method"
      description="Select a saved method or enter different details."
      savedPaymentMethodsLabel="Available methods"
      savedPaymentMethods={savedMethods}
      selectedSavedPaymentMethodId={selectedId}
      savedPaymentMethodLabels={{
        groupAriaLabel: "Checkout methods",
        defaultBadge: "Preferred",
        expiresLabel: "Expires",
      }}
      onPaymentMethodChange={(method) => setSelectedId(method?.id ?? null)}
      newPaymentMethodLabel="Enter another card"
      newPaymentMethodContent={
        <CreditCardPaymentForm value={card} onChange={setCard} showBillingAddress />
      }
    />
  );
}`,
          render: () => <ExpressCheckoutDemo />,
        },
      ],
    },
    {
      id: "shared-ui-primitives",
      group: "UI & Commerce",
      label: "Chips, Modals & Toasts",
      description: "Reusable status chips, accessible modal surfaces, and application-wide toast feedback.",
      icon: <AppsOutlinedIcon sx={{ fontSize: 18 }} />,
      verified: true,
      items: [
        {
          id: "ops-chip",
          name: "OpsChip",
          description: "One configurable chip for labels, statuses, counts, lists, paired values, account states, and address previews.",
          tags: ["Chip", "Status", "Count", "List", "Address"],
          code: `import { OpsChip } from "@simplishelf/polyform";

export function InventoryBadges() {
  return (
    <>
      <OpsChip kind="status" value="processing" tone="teal" />
      <OpsChip kind="count" value={18} countLabel="Products" tone="green" />
      <OpsChip kind="list" items={["Verified", "Priority", "Website"]} maxItems={2} />
    </>
  );
}`,
          render: () => <OpsChipDemo />,
        },
        {
          id: "ops-modal",
          name: "OpsModal",
          description: "Accessible modal with a focus trap, escape and backdrop handling, optional tabs, and caller-owned actions.",
          tags: ["Modal", "Dialog", "Accessible"],
          code: `import { useState } from "react";
import { OpsModal, OpsModalContent } from "@simplishelf/polyform";

export function DetailsDialog() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Open details</button>
      <OpsModal
        open={open}
        onClose={() => setOpen(false)}
        title="Shipment details"
        closeButtonLabel="Close details"
      >
        <OpsModalContent><p>Your shipment is ready for pickup.</p></OpsModalContent>
      </OpsModal>
    </>
  );
}`,
          render: () => <OpsModalDemo />,
        },
        {
          id: "polyform-toast",
          name: "ToastContainer & toast",
          description: "Queue success, error, info, warning, and persistent notifications from anywhere in the app.",
          tags: ["Toast", "Feedback", "Notifications"],
          code: `import { PolyFormButton, ToastContainer, toast } from "@simplishelf/polyform";

export function SaveFeedback() {
  return (
    <>
      <PolyFormButton onClick={() => toast.success("Changes saved.")}>Save</PolyFormButton>
      <ToastContainer closeButtonAriaLabel="Close notification" />
    </>
  );
}`,
          render: () => <PolyFormToastDemo />,
        },
      ],
    },
    {
      id: "typography",
      group: "UI & Commerce",
      label: "Typography & Fonts",
      description: "One typography component for headings, copy, field labels, required markers, and configurable font families.",
      icon: <FormatSizeOutlinedIcon sx={{ fontSize: 18 }} />,
      verified: true,
      items: [
        {
          id: "typography-scale",
          name: "PolyFormText",
          description: "A single text primitive with semantic styles, field labels, required markers, and named or custom font stacks.",
          tags: ["Typography", "Fonts", "Labels"],
          code: `import { POLYFORM_FONT_FAMILIES, PolyFormText } from "@simplishelf/polyform";

const fontFamilies = Object.keys(POLYFORM_FONT_FAMILIES);

export function TypeScale() {
  return (
    <>
      <PolyFormText variant="header">Section Header</PolyFormText>
      <PolyFormText variant="subheader" fontFamily="playfairDisplay">Supporting subheader</PolyFormText>
      <PolyFormText variant="body" fontFamily="inter">Readable body copy across forms and cards.</PolyFormText>
      <PolyFormText variant="fieldLabel" required>Storefront name</PolyFormText>
      <PolyFormText variant="primary" fontFamily="montserrat">Emphasized text</PolyFormText>
      <PolyFormText variant="secondary" fontFamily="monospace">Muted helper text</PolyFormText>
      {fontFamilies.map((fontFamily) => (
        <PolyFormText key={fontFamily} fontFamily={fontFamily}>{fontFamily}</PolyFormText>
      ))}
    </>
  );
}`,
          render: () => (
            <div style={{ display: "grid", gap: 10 }}>
              <PolyFormText variant="header">Section Header</PolyFormText>
              <PolyFormText variant="subheader" fontFamily="playfairDisplay">Supporting subheader</PolyFormText>
              <PolyFormText variant="body" fontFamily="inter">
                Readable body copy used across forms, drawers, and operational cards.
              </PolyFormText>
              <PolyFormText variant="fieldLabel" required>Storefront name</PolyFormText>
              <PolyFormText variant="primary" fontFamily="montserrat">Emphasized text</PolyFormText>
              <PolyFormText variant="secondary" fontFamily="monospace">Muted helper text</PolyFormText>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 8 }}>
                {Object.keys(POLYFORM_FONT_FAMILIES).map((fontFamily) => (
                  <PolyFormText key={fontFamily} fontFamily={fontFamily}>
                    {fontFamily}
                  </PolyFormText>
                ))}
              </div>
            </div>
          ),
        },
      ],
    },
    {
      id: "data-emoji",
      group: "Data",
      label: "Emoji",
      description: "Raw official Unicode emoji JSON dataset (emoji-data.json) with 3,964 entries, aliases, keywords, and groups.",
      icon: <SentimentSatisfiedAltOutlinedIcon sx={{ fontSize: 18 }} />,
      verified: true,
      items: [
        {
          id: "raw-emoji-json",
          name: "emoji-data.json",
          description: "3,964 fully-qualified Unicode emojis merged from unicode.org/Public/emoji/latest/emoji-test.txt with search keywords and category groups.",
          tags: ["JSON", "3,964 Emojis", "Raw Data"],
          code: `import emojiData from "@simplishelf/polyform/src/data/emoji-data.json";

export interface EmojiItem {
  group: string;
  codepoints: string;
  emoji: string;
  short_name: string;
  aliases: string[];
  keywords: string[];
}

const emojis = emojiData as EmojiItem[];

// Example: filter by keyword or group
const smileys = emojis.filter((item) => item.group === "Smileys & Emotion");
const rockets = emojis.filter((item) => item.keywords.includes("rocket"));

console.log(emojis.length, smileys.length, rockets);`,
          render: () => (
            <RawJsonDataViewer
              fileName="emoji-data.json"
              loadData={loadEmojiData}
            />
          ),
        },
      ],
    },
    {
      id: "data-fonts",
      group: "Data",
      label: "Fonts",
      description: "Complete PolyForm font-family JSON with named stacks and categories used by PolyFormText.",
      icon: <FormatSizeOutlinedIcon sx={{ fontSize: 18 }} />,
      verified: true,
      items: [
        {
          id: "raw-font-families-json",
          name: "font-families.json",
          description: "All font presets available to PolyFormText, including display labels, CSS font stacks, and family categories.",
          tags: ["JSON", "13 Font Families", "Typography"],
          code: `import fontFamilies from "@simplishelf/polyform/data/font-families.json";

console.log(fontFamilies.system.stack);
console.log(fontFamilies.georgia.category);
console.log(Object.keys(fontFamilies));`,
          render: () => (
            <RawJsonDataViewer
              fileName="font-families.json"
              loadData={loadFontFamiliesData}
              countLabel="13 Font Families"
            />
          ),
        },
      ],
    },
    {
      id: "data-currency-phone",
      group: "Data",
      label: "Currency & Phone",
      description: "Currency dataset (CURRENCY_OPTIONS) and international calling code dataset (ALL_COUNTRIES).",
      icon: <AttachMoneyOutlinedIcon sx={{ fontSize: 18 }} />,
      verified: true,
      items: [
        {
          id: "raw-currency-json",
          name: "CURRENCY_OPTIONS",
          description: "Complete list of world currencies derived from ISO codes, locale symbols, and country mappings.",
          tags: ["JSON", "Currency", "Raw Data"],
          code: `import currencies from "@simplishelf/polyform/src/data/currencies.json";

const usd = currencies.find((item) => item.code === "USD");
const eur = currencies.find((item) => item.code === "EUR");

console.log(currencies.length, usd, eur);`,
          render: () => (
            <RawJsonDataViewer
              fileName="currencies.json"
              loadData={loadCurrencyData}
            />
          ),
        },
        {
          id: "raw-phone-countries-json",
          name: "ALL_COUNTRIES",
          description: "Complete list of countries and international calling codes used by PhoneInput.",
          tags: ["JSON", "Dial Codes", "Raw Data"],
          code: `import phoneCountries from "@simplishelf/polyform/src/data/phone-countries.json";

const us = phoneCountries.find((c) => c.code === "US");
const india = phoneCountries.find((c) => c.code === "IN");

console.log(phoneCountries.length, us, india);`,
          render: () => (
            <RawJsonDataViewer
              fileName="phone-countries.json"
              loadData={loadPhoneCountriesData}
            />
          ),
        },
      ],
    },
    {
      id: "data-geolocations",
      group: "Data",
      label: "Geolocations",
      description: "Country list with flags, country-to-state, city, and GeoNames ZIP code JSON datasets stored locally in polyform/src/data/.",
      icon: <PublicOutlinedIcon sx={{ fontSize: 18 }} />,
      verified: true,
      items: [
        {
          id: "raw-countries-flags-json",
          name: "Countries with Flags",
          description: "Complete list of countries with ISO codes, names, emoji flags, calling codes, and currencies.",
          tags: ["JSON", "Countries", "Flags"],
          code: `import countries from "@simplishelf/polyform/src/data/countries-with-flags.json";

console.log(countries.length, countries[0]);`,
          render: () => (
            <RawJsonDataViewer
              fileName="countries-with-flags.json"
              loadData={loadCountriesWithFlagsData}
            />
          ),
        },
        {
          id: "raw-country-states-json",
          name: "Countries → States Mapping",
          description: "Dictionary mapping each country name to its array of states / provinces with ISO codes.",
          tags: ["JSON", "States", "Mapping"],
          code: `import countryStatesMap from "@simplishelf/polyform/src/data/country-states-map.json";

console.log(countryStatesMap["United States"]);`,
          render: () => (
            <RawJsonDataViewer
              fileName="country-states-map.json"
              loadData={loadCountryStatesMapData}
            />
          ),
        },
        {
          id: "raw-country-state-cities-json",
          name: "Country → State → Cities Mapping",
          description: "Nested dictionary mapping each country → state/province → array of city names (148,038 cities total). Download includes the full dataset.",
          tags: ["JSON", "148k Cities", "Mapping"],
          code: `import countryStateCitiesMap from "@simplishelf/polyform/src/data/country-state-cities-map.json";

console.log(countryStateCitiesMap["United States"]["California"]);`,
          render: () => (
            <RawJsonDataViewer
              fileName="country-state-cities-map.json"
              loadData={loadCountryStateCitiesMapData}
              maxPreviewChars={180_000}
            />
          ),
        },
        {
          id: "raw-country-state-city-zipcodes-json",
          name: "Country → State → City → Zip Codes (GeoNames)",
          description: "Official GeoNames postal code dataset (CC BY 4.0) with 1,835,354 unique postal/ZIP codes across 125 countries, 1,861 states/regions, and 1,064,039 cities. Full download is 34.3 MB.",
          tags: ["JSON", "1.83M Zip Codes", "GeoNames"],
          code: `import zipcodes from "@simplishelf/polyform/src/data/country-state-city-zipcodes.json";

// Example lookup
console.log(zipcodes["United States"]?.["California"]?.["San Francisco"]);`,
          render: () => (
            <RawJsonDataViewer
              fileName="country-state-city-zipcodes.json"
              loadData={loadZipcodesPreviewData}
              downloadUrl="/data/country-state-city-zipcodes.json"
              countLabel="1,835,354 zip codes · 125 countries"
            />
          ),
        },
        {
          id: "raw-timezones-json",
          name: "Timezones (IANA)",
          description: "Complete list of 418 IANA timezones with current GMT offsets.",
          tags: ["JSON", "418 Timezones", "Geolocations"],
          code: `import timezones from "@simplishelf/polyform/src/data/timezones.json";

const ny = timezones.find((tz) => tz.value === "America/New_York");
console.log(timezones.length, ny);`,
          render: () => (
            <RawJsonDataViewer
              fileName="timezones.json"
              loadData={loadTimezonesData}
            />
          ),
        },
      ],
    },
    {
      id: "data-catalog-crm",
      group: "Data",
      label: "Catalog & CRM",
      description: "Lead statuses, product tags, and official Google Product Taxonomy categories stored in polyform/src/data/.",
      icon: <CategoryOutlinedIcon sx={{ fontSize: 18 }} />,
      verified: true,
      items: [
        {
          id: "raw-lead-statuses-json",
          name: "Lead Statuses",
          description: "CRM sales funnel statuses with category, color, and description.",
          tags: ["JSON", "15 Statuses", "CRM"],
          code: `import leadStatuses from "@simplishelf/polyform/src/data/lead-statuses.json";

const openStatuses = leadStatuses.filter((s) => s.category === "Open");
console.log(leadStatuses.length, openStatuses);`,
          render: () => (
            <RawJsonDataViewer
              fileName="lead-statuses.json"
              loadData={loadLeadStatusesData}
            />
          ),
        },
        {
          id: "raw-product-tags-json",
          name: "Product Tags",
          description: "E-commerce merchandising, promotional, fulfillment, inventory, sustainability, and seasonal product tags.",
          tags: ["JSON", "36 Tags", "Catalog"],
          code: `import productTags from "@simplishelf/polyform/src/data/product-tags.json";

const promoTags = productTags.filter((tag) => tag.group === "Promotions");
console.log(productTags.length, promoTags);`,
          render: () => (
            <RawJsonDataViewer
              fileName="product-tags.json"
              loadData={loadProductTagsData}
            />
          ),
        },
        {
          id: "raw-google-product-categories-json",
          name: "Google Product Categories",
          description: "Nested JSON tree of all 5,595 official Google Product Taxonomy categories with numeric Google IDs ({ id, children }) across 21 top-level departments.",
          tags: ["JSON", "IDs + Tree", "5,595 Categories"],
          code: `import googleCategories from "@simplishelf/polyform/src/data/google-product-categories.json";

// Access official Google ID and nested children
const pets = googleCategories["Animals & Pet Supplies"];
const catSupplies = pets.children["Pet Supplies"].children["Cat Supplies"];

console.log(pets.id, catSupplies.id, Object.keys(catSupplies.children));`,
          render: () => (
            <RawJsonDataViewer
              fileName="google-product-categories.json"
              loadData={loadGoogleCategoriesData}
              countLabel="21 departments · 5,595 categories with IDs"
            />
          ),
        },
        {
          id: "raw-package-types-json",
          name: "Package Types",
          description: "Standard shipping package types used by AddEditPackage and fulfillment workflows.",
          tags: ["JSON", "7 Types", "Packaging"],
          code: `import packageTypes from "@simplishelf/polyform/src/data/package-types.json";

console.log(packageTypes.map((t) => t.label));`,
          render: () => (
            <RawJsonDataViewer
              fileName="package-types.json"
              loadData={loadPackageTypesData}
            />
          ),
        },
        {
          id: "raw-return-rejection-reasons-json",
          name: "Return, Rejection & Cancellation Reasons",
          description: "Standard customer return reasons (14), purchase order rejection reasons (12), and cancellation reasons (8) with eligibility flags.",
          tags: ["JSON", "34 Reasons", "Returns & PO"],
          code: `import reasons from "@simplishelf/polyform/src/data/return-rejection-reasons.json";

console.log(
  reasons.returnReasons.length,
  reasons.purchaseOrderRejectionReasons.length,
  reasons.cancellationReasons.length,
);`,
          render: () => (
            <RawJsonDataViewer
              fileName="return-rejection-reasons.json"
              loadData={loadReturnRejectionReasonsData}
              countLabel="14 return · 12 PO rejection · 8 cancellation"
            />
          ),
        },
        {
          id: "raw-order-shipment-statuses-json",
          name: "Order & Shipment Statuses",
          description: "Lifecycle statuses for orders (11) and carrier shipments (10) with stages, colors, and descriptions.",
          tags: ["JSON", "21 Statuses", "Orders"],
          code: `import statuses from "@simplishelf/polyform/src/data/order-shipment-statuses.json";

console.log(statuses.orderStatuses, statuses.shipmentStatuses);`,
          render: () => (
            <RawJsonDataViewer
              fileName="order-shipment-statuses.json"
              loadData={loadOrderShipmentStatusesData}
              countLabel="11 order · 10 shipment statuses"
            />
          ),
        },
        {
          id: "raw-shipping-carriers-json",
          name: "Shipping Carriers & Services",
          description: "Global shipping carriers (FedEx, UPS, USPS, DHL, Blue Dart, Delhivery, Canada Post, Royal Mail) with regions, service codes, and transit times.",
          tags: ["JSON", "8 Carriers", "Shipping"],
          code: `import carriers from "@simplishelf/polyform/src/data/shipping-carriers.json";

const fedex = carriers.find((c) => c.id === "FEDEX");
console.log(fedex?.services);`,
          render: () => (
            <RawJsonDataViewer
              fileName="shipping-carriers.json"
              loadData={loadShippingCarriersData}
              countLabel="8 carriers · 22 services"
            />
          ),
        },
      ],
    },
    {
      id: "data-icons",
      group: "Data",
      label: "Icons",
      description: "260 self-contained inline SVG icons stored in polyform/src/data/icons.json with zero @mui/icons-material dependency.",
      icon: <InterestsOutlinedIcon sx={{ fontSize: 18 }} />,
      verified: true,
      items: [
        {
          id: "raw-icons-json",
          name: "icons.json",
          description: "260 standalone SVG icons grouped across 10 categories with variant metadata (outlined/rounded/filled) — no external icon package required.",
          tags: ["JSON", "260 Inline SVGs", "Zero Dependency"],
          code: `import icons from "@simplishelf/polyform/src/data/icons.json";

export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const icon = icons.find((entry) => entry.name === name);
  if (!icon) return null;
  return (
    <span
      style={{ display: "inline-flex", width: size, height: size }}
      dangerouslySetInnerHTML={{ __html: icon.svg }}
    />
  );
}`,
          render: () => (
            <RawJsonDataViewer
              fileName="icons.json"
              loadData={loadIconsData}
              countLabel="260 inline SVG icons · 10 categories"
            />
          ),
        },
      ],
    },
    {
      id: "data-payments",
      group: "Data",
      label: "Payment Data",
      description: "Payment platforms, accepted payment methods, and global credit/debit card network metadata.",
      icon: <CreditCardOutlinedIcon sx={{ fontSize: 18 }} />,
      verified: true,
      items: [
        {
          id: "raw-payment-platforms-json",
          name: "Payment Platforms & Accepted Methods",
          description: "Stripe, Razorpay, PayPal, and Google Pay with all 73 accepted payment methods.",
          tags: ["JSON", "4 Platforms", "73 Methods"],
          code: `import paymentPlatforms from "@simplishelf/polyform/src/data/payment-platforms.json";

const stripe = paymentPlatforms.find((p) => p.id === "STRIPE");
console.log(stripe?.name, stripe?.methods.length);`,
          render: () => (
            <RawJsonDataViewer
              fileName="payment-platforms.json"
              loadData={loadPaymentPlatformsData}
              countLabel="4 platforms · 73 methods"
            />
          ),
        },
        {
          id: "raw-credit-cards-json",
          name: "Credit Card Networks",
          description: "Global card network metadata (Visa, Mastercard, Amex, Discover, JCB, Diners Club, UnionPay, RuPay, Maestro, Elo, Verve) with BIN prefixes, card lengths, and CVC rules.",
          tags: ["JSON", "11 Card Networks", "Payments"],
          code: `import creditCards from "@simplishelf/polyform/src/data/credit-cards.json";

const amex = creditCards.find((c) => c.id === "amex");
console.log(amex?.cvcLength, amex?.cardLengths, amex?.binPrefixes);`,
          render: () => (
            <RawJsonDataViewer
              fileName="credit-cards.json"
              loadData={loadCreditCardsData}
              countLabel="11 card networks"
            />
          ),
        },
      ],
    },
  ];
}
