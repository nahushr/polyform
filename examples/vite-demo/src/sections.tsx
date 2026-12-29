import { useState } from "react";
import { useForm } from "react-hook-form";
import AppsOutlinedIcon from "@mui/icons-material/AppsOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import CheckBoxOutlinedIcon from "@mui/icons-material/CheckBoxOutlined";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import DataObjectOutlinedIcon from "@mui/icons-material/DataObjectOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import FormatSizeOutlinedIcon from "@mui/icons-material/FormatSizeOutlined";
import InterestsOutlinedIcon from "@mui/icons-material/InterestsOutlined";
import PaletteOutlinedIcon from "@mui/icons-material/PaletteOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";
import AttachMoneyOutlinedIcon from "@mui/icons-material/AttachMoneyOutlined";
import SmartButtonOutlinedIcon from "@mui/icons-material/SmartButtonOutlined";
import SentimentSatisfiedAltOutlinedIcon from "@mui/icons-material/SentimentSatisfiedAltOutlined";
import TextFieldsOutlinedIcon from "@mui/icons-material/TextFieldsOutlined";
import {
  AddressFormController,
  ApplePayButton,
  AutocompleteInput,
  BlueButton,
  BodyText,
  CheckboxGroupInput,
  CheckboxInput,
  ChoiceChipGroupInput,
  CodeEditorInput,
  ColorPickerInput,
  CurrencyInput,
  CurrencyNumberInput,
  DatePickerInput,
  DateRangePickerInput,
  DateTimePickerInput,
  EmojiPickerInput,
  EmojiTextInput,
  FieldLabel,
  FloatingTestDataFab,
  GooglePayButton,
  GridActionBar,
  GridActionButton,
  GroupedChoiceListInput,
  Header,
  IconButton,
  IconPicker,
  ImageSlotsUpload,
  KeyValueInput,
  KeyValueSelectInput,
  KlarnaButton,
  LazyAutocompleteInput,
  LinkButton,
  LogoUploadInput,
  MultiSelectInput,
  MultipleFileUploadInput,
  MultipleImageUploadInput,
  NotesField,
  NumberStepperInput,
  PaginationComponent,
  PasswordInput,
  PayPalButton,
  PaymentWalletGroup,
  PhoneInput,
  PolyFormActionButton,
  PolyFormActionRow,
  PolyFormButton,
  PolyFormCardGrid,
  PolyFormCheckboxOption,
  PolyFormContentCard,
  PolyFormGridFrame,
  PolyFormLayout,
  PolyFormPressable,
  PolyFormTestFillButton,
  PrimaryFont,
  RadioGroupInput,
  RadioInput,
  RatingInput,
  RazorpayButton,
  RedButton,
  RequiredAsterisk,
  RichTextEditor,
  SearchInput,
  SecondaryFont,
  SegmentedTabsInput,
  SelectInput,
  SliderInput,
  Subheader,
  TextFieldInput,
  TimePickerInput,
  type AddressableFormValues,
  type DateRangeValue,
  type DateTimeValue,
  type KeyValueEntry,
  type LazyFetchResult,
} from "@simplishelf/polyform";
import type { ShowcaseSection } from "./components/PolyFormShowcaseShell";
import { AdditionalComponentsShowcase } from "./components/AdditionalComponentsShowcase";
import { RawJsonDataViewer } from "./components/RawJsonDataViewer";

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

function PolyFormContentCardDemo() {
  const [checked, setChecked] = useState(true);
  return (
    <PolyFormContentCard
      title="Sync settings"
      subtitle="Framed layout container with checkbox option and action row."
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <PolyFormCheckboxOption
          checked={checked}
          onChange={setChecked}
          label="Enable automatic inventory sync"
        />
        <PolyFormActionRow>
          <PolyFormActionButton type="button" appearance="secondary" onClick={() => setChecked(false)}>
            Reset
          </PolyFormActionButton>
          <PolyFormActionButton type="button" onClick={() => setChecked(true)}>
            Apply changes
          </PolyFormActionButton>
        </PolyFormActionRow>
      </div>
    </PolyFormContentCard>
  );
}

function PaginationDemo() {
  const [page, setPage] = useState(2);
  return (
    <PaginationComponent
      totalItems={142}
      pageSize={12}
      currentPage={page}
      itemLabel="products"
      onPageChange={(_e, nextPage) => setPage(nextPage)}
    />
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

async function fetchLazyPeople(
  searchText: string,
  start: number,
  pageSize: number,
): Promise<LazyFetchResult> {
  const q = searchText.trim().toLowerCase();
  const filtered = q
    ? LAZY_PEOPLE.filter((item) => item.label.toLowerCase().includes(q))
    : LAZY_PEOPLE;
  const options = filtered.slice(start, start + pageSize);
  return {
    options,
    hasMore: start + pageSize < filtered.length,
    totalCount: filtered.length,
  };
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
  const [marketing, setMarketing] = useState(true);
  const [terms, setTerms] = useState(false);
  return (
    <div style={{ display: "grid", gap: 8, maxWidth: 420 }}>
      <CheckboxInput
        label="Send order status notifications"
        checked={marketing}
        onChange={setMarketing}
        helperText="Customers receive SMS and email updates."
      />
      <CheckboxInput
        label="Require signature on delivery"
        checked={terms}
        onChange={setTerms}
      />
      <CheckboxInput
        label="Archived channel (disabled)"
        checked={false}
        onChange={() => undefined}
        disabled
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

function FloatingTestDataFabDemo() {
  const [showFab, setShowFab] = useState(false);
  const [loading, setLoading] = useState(false);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
      <PolyFormTestFillButton
        onAfterFill={() => "Sample callback executed."}
      />
      <PolyFormActionButton
        type="button"
        appearance="secondary"
        onClick={() => setShowFab((prev) => !prev)}
      >
        {showFab ? "Hide FloatingTestDataFab" : "Preview FloatingTestDataFab"}
      </PolyFormActionButton>
      {showFab && (
        <FloatingTestDataFab
          loading={loading}
          onClick={() => {
            setLoading(true);
            setTimeout(() => setLoading(false), 800);
          }}
        />
      )}
    </div>
  );
}

export function buildPolyFormSections(): ShowcaseSection[] {
  return [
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
          description: "Single checkbox with label, helper text, error, and disabled states.",
          tags: ["Checkbox", "Boolean"],
          code: `import { useState } from "react";
import { CheckboxInput } from "@simplishelf/polyform";

export function OrderNotificationsCheckbox() {
  const [checked, setChecked] = useState(true);
  return (
    <CheckboxInput
      label="Send order status notifications"
      checked={checked}
      onChange={setChecked}
      helperText="Customers receive SMS and email updates."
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
      id: "buttons",
      group: "UI & Commerce",
      label: "Buttons & Wallets",
      description: "Standardized buttons, action bars, and payment wallet buttons.",
      icon: <SmartButtonOutlinedIcon sx={{ fontSize: 18 }} />,
      items: [
        {
          id: "polyform-buttons",
          name: "PolyFormButton, BlueButton, RedButton & LinkButton",
          description: "Core action buttons and pressable surface.",
          tags: ["Buttons", "Actions"],
          code: `import { BlueButton, LinkButton, PolyFormButton, RedButton } from "@simplishelf/polyform";

export function CoreButtons() {
  return (
    <>
      <PolyFormButton>Save</PolyFormButton>
      <BlueButton>Confirm</BlueButton>
      <RedButton>Delete</RedButton>
      <LinkButton>View details</LinkButton>
    </>
  );
}`,
          render: () => (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
              <PolyFormButton>PolyFormButton</PolyFormButton>
              <BlueButton>BlueButton</BlueButton>
              <RedButton>RedButton</RedButton>
              <LinkButton>LinkButton</LinkButton>
              <PolyFormPressable onPress={() => undefined} style={{ padding: "8px 14px", borderRadius: 8, border: "1px solid #d5e5d9", background: "#fff", cursor: "pointer" }}>
                PolyFormPressable
              </PolyFormPressable>
            </div>
          ),
        },
        {
          id: "icon-button",
          name: "IconButton",
          description: "Stable PolyForm wrapper around MUI IconButton for compact toolbar and row actions.",
          tags: ["Icon", "Action"],
          code: `import { IconButton } from "@simplishelf/polyform";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";

export function RowActions() {
  return (
    <IconButton aria-label="Edit item" onClick={() => undefined}>
      <EditOutlinedIcon fontSize="small" />
    </IconButton>
  );
}`,
          render: () => (
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <IconButton aria-label="Edit" color="primary">
                <EditOutlinedIcon fontSize="small" />
              </IconButton>
              <IconButton aria-label="Share">
                <ShareOutlinedIcon fontSize="small" />
              </IconButton>
              <IconButton aria-label="Delete" color="error">
                <DeleteOutlineOutlinedIcon fontSize="small" />
              </IconButton>
            </div>
          ),
        },
        {
          id: "test-fill-buttons",
          name: "PolyFormTestFillButton & FloatingTestDataFab",
          description: "Inline and floating action buttons for populating registered forms with sample data.",
          tags: ["Test Data", "FAB"],
          code: `import { FloatingTestDataFab, PolyFormTestFillButton } from "@simplishelf/polyform";

export function TestDataControls() {
  return (
    <>
      <PolyFormTestFillButton onAfterFill={() => "Sample data applied."} />
      <FloatingTestDataFab loading={false} onClick={() => undefined} />
    </>
  );
}`,
          render: () => <FloatingTestDataFabDemo />,
        },
        {
          id: "grid-action-bar",
          name: "GridActionBar & GridActionButton",
          description: "Toolbar action bar for data grids and tables.",
          tags: ["Toolbar", "Grid"],
          code: `import { GridActionBar, GridActionButton } from "@simplishelf/polyform";

export function TableActions() {
  return (
    <GridActionBar>
      <GridActionButton>Export CSV</GridActionButton>
      <GridActionButton appearance="secondary">Refresh</GridActionButton>
    </GridActionBar>
  );
}`,
          render: () => (
            <GridActionBar>
              <GridActionButton>Export CSV</GridActionButton>
              <GridActionButton appearance="secondary">Refresh</GridActionButton>
            </GridActionBar>
          ),
        },
        {
          id: "payment-wallet-group",
          name: "PaymentWalletGroup",
          description: "Branded Apple Pay, Google Pay, PayPal, Klarna, and Razorpay express buttons.",
          tags: ["Wallets", "Checkout"],
          code: `import {
  ApplePayButton,
  GooglePayButton,
  KlarnaButton,
  PayPalButton,
  PaymentWalletGroup,
  RazorpayButton,
} from "@simplishelf/polyform";

export function WalletButtons() {
  return (
    <PaymentWalletGroup>
      <ApplePayButton onClick={() => undefined} />
      <GooglePayButton onClick={() => undefined} />
      <PayPalButton onClick={() => undefined} />
      <KlarnaButton onClick={() => undefined} />
      <RazorpayButton onClick={() => undefined} />
    </PaymentWalletGroup>
  );
}`,
          render: () => (
            <PaymentWalletGroup>
              <ApplePayButton onClick={() => undefined} />
              <GooglePayButton onClick={() => undefined} />
              <PayPalButton onClick={() => undefined} />
              <KlarnaButton onClick={() => undefined} />
              <RazorpayButton onClick={() => undefined} />
            </PaymentWalletGroup>
          ),
        },
      ],
    },
    {
      id: "typography",
      group: "UI & Commerce",
      label: "Typography & Fonts",
      description: "Consistent heading, subheading, body, label, required asterisk, and font primitives.",
      icon: <FormatSizeOutlinedIcon sx={{ fontSize: 18 }} />,
      items: [
        {
          id: "typography-scale",
          name: "Header, Subheader, BodyText, FieldLabel & RequiredAsterisk",
          description: "Core PolyForm typographic hierarchy and required-field indicator.",
          tags: ["Typography", "Labels"],
          code: `import {
  BodyText,
  FieldLabel,
  Header,
  PrimaryFont,
  RequiredAsterisk,
  SecondaryFont,
  Subheader,
} from "@simplishelf/polyform";

export function TypeScale() {
  return (
    <>
      <Header label="Section Header" />
      <Subheader label="Supporting subheader" />
      <BodyText>Readable body copy across forms and cards.</BodyText>
      <FieldLabel>Storefront name <RequiredAsterisk /></FieldLabel>
      <PrimaryFont>PrimaryFont sample text</PrimaryFont>
      <SecondaryFont>SecondaryFont muted helper text</SecondaryFont>
    </>
  );
}`,
          render: () => (
            <div style={{ display: "grid", gap: 10 }}>
              <Header label="Section Header" />
              <Subheader label="Supporting subheader" />
              <BodyText>Readable body copy used across forms, drawers, and operational cards.</BodyText>
              <FieldLabel>
                Storefront name <RequiredAsterisk />
              </FieldLabel>
              <PrimaryFont>PrimaryFont sample text</PrimaryFont>
              <SecondaryFont>SecondaryFont muted helper text</SecondaryFont>
            </div>
          ),
        },
      ],
    },
    {
      id: "layout",
      group: "UI & Commerce",
      label: "Layout & Pagination",
      description: "Framed layout cards, card grids, grid frames, and pagination controls.",
      icon: <DashboardOutlinedIcon sx={{ fontSize: 18 }} />,
      items: [
        {
          id: "polyform-card-grid",
          name: "PolyFormLayout, PolyFormCardGrid & PolyFormGridFrame",
          description: "Multi-column card layout shell and embedded data-grid sizing wrapper.",
          tags: ["Grid", "Layout", "Frame"],
          code: `import { PolyFormCardGrid, PolyFormContentCard, PolyFormGridFrame, PolyFormLayout } from "@simplishelf/polyform";

export function FormLayoutShell() {
  return (
    <PolyFormLayout>
      <PolyFormCardGrid columns={2}>
        <PolyFormContentCard title="Column 1">Content A</PolyFormContentCard>
        <PolyFormContentCard title="Column 2">Content B</PolyFormContentCard>
      </PolyFormCardGrid>
      <PolyFormGridFrame>Embedded data grid container</PolyFormGridFrame>
    </PolyFormLayout>
  );
}`,
          render: () => (
            <PolyFormLayout>
              <PolyFormCardGrid columns={2}>
                <PolyFormContentCard title="Primary details" subtitle="Responsive 2-column grid item.">
                  <BodyText>Card content A</BodyText>
                </PolyFormContentCard>
                <PolyFormContentCard title="Secondary details" subtitle="Consistent spacing and borders.">
                  <BodyText>Card content B</BodyText>
                </PolyFormContentCard>
              </PolyFormCardGrid>
              <PolyFormGridFrame>
                <div style={{ padding: 16, border: "1px dashed #c8d9ce", borderRadius: 10, background: "#f7fbf8", color: "#557063", fontSize: 13 }}>
                  PolyFormGridFrame — sizing wrapper for embedded tables and data grids.
                </div>
              </PolyFormGridFrame>
            </PolyFormLayout>
          ),
        },
        {
          id: "polyform-content-card",
          name: "PolyFormContentCard",
          description: "Reusable framed card with PolyFormCheckboxOption and PolyFormActionRow.",
          tags: ["Card", "Layout"],
          code: `import { useState } from "react";
import {
  PolyFormActionButton,
  PolyFormActionRow,
  PolyFormCheckboxOption,
  PolyFormContentCard,
} from "@simplishelf/polyform";

export function SyncSettingsCard() {
  const [checked, setChecked] = useState(true);
  return (
    <PolyFormContentCard title="Sync settings" subtitle="Configure automatic updates.">
      <PolyFormCheckboxOption checked={checked} onChange={setChecked} label="Enable inventory sync" />
      <PolyFormActionRow>
        <PolyFormActionButton type="button" appearance="secondary">Reset</PolyFormActionButton>
        <PolyFormActionButton type="button">Apply</PolyFormActionButton>
      </PolyFormActionRow>
    </PolyFormContentCard>
  );
}`,
          render: () => <PolyFormContentCardDemo />,
        },
        {
          id: "pagination-component",
          name: "PaginationComponent",
          description: "Item count and page navigation bar.",
          tags: ["Pagination", "Navigation"],
          code: `import { useState } from "react";
import { PaginationComponent } from "@simplishelf/polyform";

export function ProductPagination() {
  const [page, setPage] = useState(2);
  return (
    <PaginationComponent
      totalItems={142}
      pageSize={12}
      currentPage={page}
      itemLabel="products"
      onPageChange={(_e, nextPage) => setPage(nextPage)}
    />
  );
}`,
          render: () => <PaginationDemo />,
        },
      ],
    },
    {
      id: "more",
      group: "UI & Commerce",
      label: "Product & Hierarchy Sandbox",
      description: "Product sections, package attachments, pickup location inventory, and async hierarchical autocomplete.",
      icon: <AppsOutlinedIcon sx={{ fontSize: 18 }} />,
      items: [
        {
          id: "additional-showcase",
          name: "AdditionalComponentsShowcase",
          description: "Full sandbox with ProductBasicInfoSection, ProductVariantsSection, PackageAttachments, PickupLocationQuantityManager, and HierarchicalAutocompleteInput.",
          tags: ["Products", "Inventory", "Hierarchy"],
          code: `import {
  HierarchicalAutocompleteInput,
  PackageAttachments,
  PickupLocationQuantityManager,
  ProductBasicInfoSection,
  ProductVariantsSection,
} from "@simplishelf/polyform";`,
          render: () => <AdditionalComponentsShowcase />,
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
  ];
}
