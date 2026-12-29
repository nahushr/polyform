import { useState } from "react";
import AppsOutlinedIcon from "@mui/icons-material/AppsOutlined";
import CheckBoxOutlinedIcon from "@mui/icons-material/CheckBoxOutlined";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import ForumOutlinedIcon from "@mui/icons-material/ForumOutlined";
import PaletteOutlinedIcon from "@mui/icons-material/PaletteOutlined";
import SmartButtonOutlinedIcon from "@mui/icons-material/SmartButtonOutlined";
import {
  ApplePayButton,
  AttachmentPicker,
  AutocompleteInput,
  BlueButton,
  ChatProviderControls,
  ChoiceChipGroupInput,
  CodeEditorInput,
  ColorPickerInput,
  ColorSwatch,
  CommentComposer,
  CurrencyNumberInput,
  EmojiPicker,
  EmojiTextInput,
  FileDropZone,
  GooglePayButton,
  GridActionBar,
  GridActionButton,
  GroupedChoiceListInput,
  ImageSlotsUpload,
  KlarnaButton,
  LinkButton,
  MultiSelectInput,
  NumberStepperInput,
  PaginationComponent,
  PayPalButton,
  PaymentWalletGroup,
  PolyFormActionButton,
  PolyFormActionRow,
  PolyFormButton,
  PolyFormCheckboxOption,
  PolyFormContentCard,
  PolyFormPressable,
  RatingPicker,
  RazorpayButton,
  RedButton,
  ReplyRolePicker,
  SearchInput,
  SegmentedTabsInput,
  SelectInput,
  WebsiteProjectEditor,
  type ThreadCraftAttachment,
  type ThreadCraftReplyAuthorType,
  type WebsiteProject,
} from "@simplishelf/polyform";
import type { ShowcaseSection } from "./components/PolyFormShowcaseShell";
import { AdditionalComponentsShowcase } from "./components/AdditionalComponentsShowcase";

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
  return (
    <ChoiceChipGroupInput
      ariaLabel="Shipping speed"
      options={[
        { value: "economy", label: "Economy" },
        { value: "standard", label: "Standard" },
        { value: "express", label: "Express" },
        { value: "overnight", label: "Overnight" },
      ]}
      value={chip}
      onChange={(next) => setChip(String(next))}
    />
  );
}

function GroupedChoiceListDemo() {
  const [grouped, setGrouped] = useState("fedex-ground");
  return (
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
  const [price, setPrice] = useState("189.50");
  const [currency, setCurrency] = useState("USD");
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "end", maxWidth: 360 }}>
      <CurrencyNumberInput
        label="Unit price"
        currency={currency}
        value={price}
        onChange={(event) => setPrice(event.target.value)}
      />
      <select
        aria-label="Currency"
        value={currency}
        onChange={(event) => setCurrency(event.target.value)}
        style={{ height: 40, padding: "0 10px", borderRadius: 10, border: "1px solid #d5e5d9", background: "#fff", fontWeight: 600 }}
      >
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="GBP">GBP</option>
        <option value="INR">INR</option>
      </select>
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
  const [query, setQuery] = useState("");
  return (
    <div style={{ maxWidth: 420 }}>
      <SearchInput value={query} onChange={setQuery} placeholder="Search SKUs..." onClear={() => setQuery("")} />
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

function ColorSwatchDemo() {
  const [selected, setSelected] = useState("#087d70");
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
      {["#087d70", "#17563d", "#2563eb", "#7c3aed", "#d97706", "#b91c1c"].map((hex) => (
        <button
          key={hex}
          type="button"
          onClick={() => setSelected(hex)}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "5px 12px",
            borderRadius: 999,
            border: selected === hex ? "1.5px solid #087d70" : "1px solid #dce9df",
            background: selected === hex ? "#eef8f3" : "#fff",
            cursor: "pointer",
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          <ColorSwatch color={hex} />
          <span>{hex}</span>
        </button>
      ))}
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

function FileDropZoneDemo() {
  const [file, setFile] = useState<File | null>(null);
  return (
    <div style={{ maxWidth: 520 }}>
      <FileDropZone
        accept=".csv,.xlsx,.pdf"
        maxSizeMB={5}
        currentFile={file}
        onFileSelect={setFile}
        onFileClear={() => setFile(null)}
      />
    </div>
  );
}

function ImageSlotsDemo() {
  const [slots, setSlots] = useState<string[]>([
    "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
    "",
    "",
  ]);
  return (
    <ImageSlotsUpload
      headerLabel="Product images (4 slots)"
      slots={[
        { label: "Front", required: true },
        { label: "Back" },
        { label: "Detail" },
        { label: "Lifestyle" },
      ]}
      values={slots}
      onChange={setSlots}
    />
  );
}

function WebsiteProjectEditorDemo() {
  const [project, setProject] = useState<WebsiteProject>({
    folders: ["styles", "scripts"],
    files: [
      {
        path: "index.html",
        contentEncoding: "UTF-8",
        contentType: "text/html",
        content: `<!doctype html><html><head><link rel="stylesheet" href="/styles/site.css"/></head><body><main class="hero"><h1>PolyForm Storefront</h1><p>Emerald-themed multi-file editor with live preview.</p></main></body></html>`,
      },
      {
        path: "styles/site.css",
        contentEncoding: "UTF-8",
        contentType: "text/css",
        content: `body{margin:0;font-family:Inter,sans-serif;background:#f7fbf8;color:#122e22}.hero{padding:48px 32px}h1{color:#087d70;margin:0 0 8px}`,
      },
      {
        path: "scripts/site.js",
        contentEncoding: "UTF-8",
        contentType: "text/javascript",
        content: `console.log("Storefront preview ready");`,
      },
    ],
  });
  return <WebsiteProjectEditor value={project} onChange={setProject} />;
}

function CodeEditorDemo() {
  const [code, setCode] = useState(
    `<section style="padding: 24px; font-family: Inter, sans-serif;">\n  <h1>Hello PolyForm</h1>\n  <p>Edit live HTML, CSS, and JS files.</p>\n</section>`,
  );
  return (
    <CodeEditorInput
      label="HTML snippet"
      language="html"
      value={code}
      onChange={setCode}
      maxHeight="260px"
    />
  );
}

function CommentComposerDemo() {
  return (
    <CommentComposer
      variant="review"
      showRating
      allowRatingInput
      allowAttachments
      allowEmoji
      newCommentAuthorType="customer"
      replyingTo={null}
      onCancelReply={() => undefined}
      onSubmit={async () => undefined}
    />
  );
}

function AttachmentPickerDemo() {
  const [attachments, setAttachments] = useState<ThreadCraftAttachment[]>([]);
  return <AttachmentPicker attachments={attachments} onChange={setAttachments} />;
}

function RatingPickerDemo() {
  const [rating, setRating] = useState(5);
  return <RatingPicker value={rating} onChange={setRating} />;
}

function ReplyRolePickerDemo() {
  const [role, setRole] = useState<ThreadCraftReplyAuthorType>("customer");
  return <ReplyRolePicker variant="review" value={role} onChange={setRole} />;
}

function ChatProviderControlsDemo() {
  const [provider, setProvider] = useState("groq");
  return (
    <ChatProviderControls
      selectedProvider={provider}
      selectedModel="llama-3.3-70b"
      showApiKeyInput={false}
      providers={[
        { id: "groq", label: "Groq", models: [{ id: "llama-3.3-70b", label: "Llama 3.3 70B" }] },
        { id: "openai", label: "OpenAI", models: [{ id: "gpt-4o-mini", label: "GPT-4o mini" }] },
      ]}
      onProviderChange={setProvider}
      onModelChange={() => undefined}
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

export function buildPolyFormSections(): ShowcaseSection[] {
  return [
    {
      id: "selection",
      group: "Form Controls",
      label: "Selection & Dropdowns",
      description: "Individual selection, dropdown, chip, grouped list, and segmented tab components.",
      icon: <CheckBoxOutlinedIcon sx={{ fontSize: 18 }} />,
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
      options={[
        { value: "economy", label: "Economy" },
        { value: "standard", label: "Standard" },
        { value: "express", label: "Express" },
        { value: "overnight", label: "Overnight" },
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
      ],
    },
    {
      id: "numeric-visual",
      group: "Form Controls",
      label: "Numeric & Visual Inputs",
      description: "Individual currency, stepper, search, color, swatch, and emoji text inputs.",
      icon: <PaletteOutlinedIcon sx={{ fontSize: 18 }} />,
      items: [
        {
          id: "currency-number-input",
          name: "CurrencyNumberInput",
          description: "Formatted numeric amount field with aligned currency flag and symbol.",
          tags: ["Currency", "Formatted"],
          code: `import { useState } from "react";
import { CurrencyNumberInput } from "@simplishelf/polyform";

export function UnitPriceInput() {
  const [price, setPrice] = useState("189.50");
  return (
    <CurrencyNumberInput
      label="Unit price"
      currency="USD"
      value={price}
      onChange={(event) => setPrice(event.target.value)}
    />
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

export function SkuSearch() {
  const [query, setQuery] = useState("");
  return (
    <SearchInput
      value={query}
      onChange={setQuery}
      placeholder="Search SKUs..."
      onClear={() => setQuery("")}
    />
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
          id: "color-swatch",
          name: "ColorSwatch",
          description: "Compact color preview swatch primitive for palettes and variants.",
          tags: ["Swatch", "Visual"],
          code: `import { ColorSwatch } from "@simplishelf/polyform";

export function PaletteSwatches() {
  return <ColorSwatch color="#087d70" />;
}`,
          render: () => <ColorSwatchDemo />,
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
      ],
    },
    {
      id: "uploads",
      group: "Form Controls",
      label: "Uploads & Media",
      description: "Drag-and-drop file upload and multi-slot image upload components.",
      icon: <CloudUploadOutlinedIcon sx={{ fontSize: 18 }} />,
      items: [
        {
          id: "file-drop-zone",
          name: "FileDropZone",
          description: "Validated drag-and-drop CSV/XLSX/PDF uploader with clear control.",
          tags: ["Drag & Drop", "Upload"],
          code: `import { useState } from "react";
import { FileDropZone } from "@simplishelf/polyform";

export function CsvUploader() {
  const [file, setFile] = useState<File | null>(null);
  return (
    <FileDropZone
      accept=".csv,.xlsx,.pdf"
      maxSizeMB={5}
      currentFile={file}
      onFileSelect={setFile}
      onFileClear={() => setFile(null)}
    />
  );
}`,
          render: () => <FileDropZoneDemo />,
        },
        {
          id: "image-slots-upload",
          name: "ImageSlotsUpload",
          description: "Fixed multi-slot gallery uploader with required slot indicators.",
          tags: ["Gallery", "Slots"],
          code: `import { useState } from "react";
import { ImageSlotsUpload } from "@simplishelf/polyform";

export function ProductSlots() {
  const [slots, setSlots] = useState<string[]>(["", "", "", ""]);
  return (
    <ImageSlotsUpload
      headerLabel="Product images (4 slots)"
      slots={[
        { label: "Front", required: true },
        { label: "Back" },
        { label: "Detail" },
        { label: "Lifestyle" },
      ]}
      values={slots}
      onChange={setSlots}
    />
  );
}`,
          render: () => <ImageSlotsDemo />,
        },
      ],
    },
    {
      id: "editors",
      group: "Editors & Messaging",
      label: "Website & Code Editors",
      description: "Borderless emerald WebsiteProjectEditor and syntax-highlighted CodeEditorInput.",
      icon: <CodeOutlinedIcon sx={{ fontSize: 18 }} />,
      items: [
        {
          id: "website-project-editor",
          name: "WebsiteProjectEditor",
          description: "Multi-file storefront explorer, code editor, and live preview with emerald theming and no outer border.",
          tags: ["Emerald", "Live Preview"],
          code: `import { useState } from "react";
import { WebsiteProjectEditor, type WebsiteProject } from "@simplishelf/polyform";

export function StorefrontEditor() {
  const [project, setProject] = useState<WebsiteProject>({
    folders: ["styles"],
    files: [
      { path: "index.html", contentEncoding: "UTF-8", contentType: "text/html", content: "<h1>Hello</h1>" },
    ],
  });
  return <WebsiteProjectEditor value={project} onChange={setProject} />;
}`,
          render: () => <WebsiteProjectEditorDemo />,
        },
        {
          id: "code-editor-input",
          name: "CodeEditorInput",
          description: "CodeMirror-backed code editor supporting HTML, CSS, JS, TS, SQL, Python, and JSON.",
          tags: ["CodeMirror", "Syntax"],
          code: `import { useState } from "react";
import { CodeEditorInput } from "@simplishelf/polyform";

export function HtmlSnippetEditor() {
  const [code, setCode] = useState("<h1>Hello PolyForm</h1>");
  return (
    <CodeEditorInput
      label="HTML snippet"
      language="html"
      value={code}
      onChange={setCode}
      maxHeight="260px"
    />
  );
}`,
          render: () => <CodeEditorDemo />,
        },
      ],
    },
    {
      id: "messaging",
      group: "Editors & Messaging",
      label: "Messaging & Reviews",
      description: "Individual ThreadCraft composer and picker controls.",
      icon: <ForumOutlinedIcon sx={{ fontSize: 18 }} />,
      items: [
        {
          id: "comment-composer",
          name: "CommentComposer",
          description: "Composable review and chat composer with ratings, attachments, and emojis.",
          tags: ["Composer", "Reviews"],
          code: `import { CommentComposer } from "@simplishelf/polyform";

export function ReviewComposer() {
  return (
    <CommentComposer
      variant="review"
      showRating
      allowRatingInput
      allowAttachments
      allowEmoji
      newCommentAuthorType="customer"
      replyingTo={null}
      onCancelReply={() => undefined}
      onSubmit={async (payload) => console.log(payload)}
    />
  );
}`,
          render: () => <CommentComposerDemo />,
        },
        {
          id: "attachment-picker",
          name: "AttachmentPicker",
          description: "File attachment selector for comments and messages.",
          tags: ["Attachments", "Chat"],
          code: `import { useState } from "react";
import { AttachmentPicker, type ThreadCraftAttachment } from "@simplishelf/polyform";

export function ChatAttachments() {
  const [attachments, setAttachments] = useState<ThreadCraftAttachment[]>([]);
  return <AttachmentPicker attachments={attachments} onChange={setAttachments} />;
}`,
          render: () => <AttachmentPickerDemo />,
        },
        {
          id: "emoji-picker",
          name: "EmojiPicker",
          description: "Searchable emoji popover picker.",
          tags: ["Emoji", "Picker"],
          code: `import { EmojiPicker } from "@simplishelf/polyform";

export function ReactionPicker() {
  return <EmojiPicker onSelect={(emoji) => console.log(emoji)} />;
}`,
          render: () => <EmojiPicker onSelect={() => undefined} />,
        },
        {
          id: "rating-picker",
          name: "RatingPicker",
          description: "Interactive star rating picker.",
          tags: ["Rating", "Reviews"],
          code: `import { useState } from "react";
import { RatingPicker } from "@simplishelf/polyform";

export function StarRating() {
  const [rating, setRating] = useState(5);
  return <RatingPicker value={rating} onChange={setRating} />;
}`,
          render: () => <RatingPickerDemo />,
        },
        {
          id: "reply-role-picker",
          name: "ReplyRolePicker",
          description: "Switch between customer and store reply author modes.",
          tags: ["Role", "Replies"],
          code: `import { useState } from "react";
import { ReplyRolePicker, type ThreadCraftReplyAuthorType } from "@simplishelf/polyform";

export function AuthorRoleToggle() {
  const [role, setRole] = useState<ThreadCraftReplyAuthorType>("customer");
  return <ReplyRolePicker variant="review" value={role} onChange={setRole} />;
}`,
          render: () => <ReplyRolePickerDemo />,
        },
        {
          id: "chat-provider-controls",
          name: "ChatProviderControls",
          description: "AI provider and model selector bar for chat interfaces.",
          tags: ["AI", "Providers"],
          code: `import { ChatProviderControls } from "@simplishelf/polyform";

export function ProviderBar() {
  return (
    <ChatProviderControls
      selectedProvider="groq"
      selectedModel="llama-3.3-70b"
      showApiKeyInput={false}
      providers={[
        { id: "groq", label: "Groq", models: [{ id: "llama-3.3-70b", label: "Llama 3.3 70B" }] },
      ]}
    />
  );
}`,
          render: () => <ChatProviderControlsDemo />,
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
      id: "layout",
      group: "UI & Commerce",
      label: "Layout & Pagination",
      description: "Framed layout cards and pagination controls.",
      icon: <DashboardOutlinedIcon sx={{ fontSize: 18 }} />,
      items: [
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
  ];
}
