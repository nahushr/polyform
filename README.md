<p align="center">
  <img src="assets/polyform-logo.png" alt="PolyForm" width="560" />
</p>

<p align="center">
  <a href="https://github.com/nahushr/polyform/actions/workflows/deploy.yml"><img alt="Build, analyze, and publish" src="https://github.com/nahushr/polyform/actions/workflows/deploy.yml/badge.svg?branch=main" /></a>
  <img alt="React 18+" src="https://img.shields.io/badge/React-18%2B-61DAFB?logo=react&logoColor=111827" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-types%20included-3178C6?logo=typescript&logoColor=white" />
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-16a085.svg" /></a>
</p>

<p align="center">
  <a href="https://polyform.surge.sh"><img alt="Live demo on polyform.surge.sh" src="https://img.shields.io/badge/demo-polyform.surge.sh-087d70?style=flat-square" /></a>
</p>

<p align="center">
  <a href="https://stackblitz.com/fork/github/nahushr/polyform?file=examples%2Fvite-demo%2Fsrc%2FApp.tsx&amp;startScript=dev%3Aexample"><img alt="Open the latest PolyForm example in StackBlitz" src="https://developer.stackblitz.com/img/open_in_stackblitz.svg" /></a>
</p>

## Demo

| Online                                                | Local                                                                      |
| ----------------------------------------------------- | -------------------------------------------------------------------------- |
| [Live demo](https://polyform.surge.sh) · [StackBlitz](https://stackblitz.com/fork/github/nahushr/polyform?file=examples%2Fvite-demo%2Fsrc%2FApp.tsx&startScript=dev%3Aexample) | `npm ci` → `npm run dev:example` → [localhost:7001](http://localhost:7001) |

| Example                   | Fixture                                                                                                                                    | Features                                                                                                    |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| Component catalogue       | [`examples/vite-demo/src/sections.tsx`](examples/vite-demo/src/sections.tsx)                                                              | Standalone form controls, navigation, buttons, editors, uploads, payment inputs, and table components         |
| Interactive form workflow | [`examples/vite-demo/src/sections.tsx`](examples/vite-demo/src/sections.tsx)                                                              | Fill sample data, edit values, submit current values as JSON, and switch to the formatted view mode          |
| Additional components     | [`examples/vite-demo/src/components/AdditionalComponentsShowcase.tsx`](examples/vite-demo/src/components/AdditionalComponentsShowcase.tsx) | Standalone controls, product sections, website editor, messaging, buttons, and pagination                    |
| Shared UI                 | [`examples/vite-demo/src/sections.tsx`](examples/vite-demo/src/sections.tsx)                                                              | OpsChip variants, modal behavior, and PolyForm toast notifications                                           |
| Table components          | [`examples/vite-demo/src/sections.tsx`](examples/vite-demo/src/sections.tsx)                                                              | Nested filter builder, SQL preview, saved-view navigation with add/edit/delete, and pagination               |

## Install and import

```sh
npm install @simplishelf/polyform react react-dom react-hook-form @mui/material @mui/icons-material @emotion/react @emotion/styled
```

PolyForm's code editor, rich text editor, phone controls, date controls, upload feedback, and field formatting are implemented in the package. They do not require editor, phone-formatting, date-formatting, or toast packages.

Import the package stylesheet once in your app entry:

```tsx
import "@simplishelf/polyform/style.css";
```

### Tailwind CSS

PolyForm does not require Tailwind as a dependency. Tailwind utility classes can
be passed to the root of every component with `className`; `PolyForm` also has
`classNames` slots for its cards, headings, dividers, sections, field grid
items, and read-only view. Card and section configs accept their own class
names as well. Each field config's `className` targets its grid item in both
edit and view modes. Import PolyForm's stylesheet before your Tailwind
stylesheet so your app utilities can take precedence.

```tsx
// main.tsx: keep the app's Tailwind stylesheet after PolyForm's defaults.
import "@simplishelf/polyform/style.css";
import "./index.css";

<PolyForm
  cards={cards}
  control={control}
  errors={errors}
  className="space-y-6"
  classNames={{
    card: "rounded-2xl border border-emerald-200 shadow-sm",
    cardHeader: "px-6 py-5",
    cardTitle: "text-xl font-semibold text-emerald-950",
    cardSubtitle: "mt-1 text-sm text-slate-600",
    fieldGridItem: "min-w-0",
  }}
/>

<TextFieldInput
  label="Company name"
  value={company}
  onChange={(event) => setCompany(event.target.value)}
  className="w-full [&_.MuiOutlinedInput-root]:rounded-xl"
/>
```

For Tailwind v4, define the app stylesheet with `@import "tailwindcss";`.
For Tailwind v3, use the usual `@tailwind base;`, `@tailwind components;`, and
`@tailwind utilities;` directives and scan your app's source files. Use Tailwind's
important modifier on a utility when it needs to override a more specific MUI
or inline style.

Mount PolyForm's `ToastContainer` if you want upload validation and status messages. The file and image controls use PolyForm's own `toast` API.

## One configuration for multiple cards

Put the form fields in one array and arrange slices of that array into as many cards and sections as needed. Each card can have its own header, subtitle, and styling. A notes card is another item in the same `cards` structure.

```tsx
import { useForm } from "react-hook-form";
import {
  FieldType,
  PolyForm,
  type FormCardConfig,
} from "@simplishelf/polyform";

interface LeadFormData {
  firstName: string;
  email: string;
  notes: string;
}

const fields = [
  { name: "firstName", label: "First name", required: true },
  { name: "email", label: "Email", type: FieldType.Email, required: true },
  { name: "notes", label: "Notes", type: FieldType.Textarea, rows: 4 },
] satisfies import("@simplishelf/polyform").FieldConfig<LeadFormData>[];

const cards: FormCardConfig<LeadFormData>[] = [
  {
    header: "Lead information",
    subtitle: "Contact details",
    sections: [{ fields: fields.slice(0, 2) }],
  },
  {
    header: "Notes",
    subtitle: "Add useful context for the team",
    sections: [{ fields: fields.slice(2) }],
  },
];

function LeadForm() {
  const {
    control,
    handleSubmit,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<LeadFormData>();

  return (
    <form onSubmit={handleSubmit((values) => console.log(values))}>
      <PolyForm
        cards={cards}
        control={control}
        errors={errors}
        setValue={setValue}
        trigger={trigger}
        classNames={{
          card: "lead-card",
          cardTitle: "lead-card__title",
          cardSubtitle: "lead-card__subtitle",
        }}
      />
      <button type="submit">Submit</button>
    </form>
  );
}
```

Use a `Custom` item in a section's `fields` array to place any React component
inside the same responsive layout. Give it a stable `id`; custom items are
rendered in edit and view modes and are ignored by the test-data filler.

```tsx
{
  type: FieldType.Custom,
  id: "storefront-guidance",
  component: <StorefrontGuidance />,
  gridSize: { xs: 12, sm: 12 },
}
```

`classNames` accepts class names for the root, card, card header/title/subtitle/divider, sections, and field grid items. Each card and section can also override its own classes with `className`, `headerClassName`, `titleClassName`, `subtitleClassName`, and related section props. A horizontal divider appears below each card heading. Set `titleTypography` and `subtitleTypography` per card to customize `fontStyle`, `color`, `fontSize`, and `fontFamily`. View mode has its own summary layout and accepts `viewRoot`, `viewCard`, `viewCardTitle`, `viewSection`, and related `view*` class names for independent styling.

### Optional test-data button

`PolyFormTestFillButton` is a styled button shell. Pass an `onFill` callback that owns the values and updates your form. PolyForm does not ship sample records or automatically change field values. The Vite example keeps its randomized test data and field-aware filling logic in the example project.

```tsx
import { useForm } from "react-hook-form";
import { PolyForm, PolyFormTestFillButton } from "@simplishelf/polyform";

function LeadForm() {
  const {
    control,
    handleSubmit,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<LeadFormData>();

  return (
    <form onSubmit={handleSubmit((values) => console.log(values))}>
      <PolyForm
        cards={cards}
        control={control}
        errors={errors}
        setValue={setValue}
        trigger={trigger}
      />
      <PolyFormTestFillButton
        className="lead-form__test-fill"
        onFill={() => {
          setValue("firstName", "Avery");
          setValue("email", "avery@example.com");
        }}
      />
      <button type="submit">Submit</button>
    </form>
  );
}
```

For server-backed dropdowns, have the callback choose an option returned by that field's fetch function, then pass the matching option metadata back through the field config or `lazyOptions` prop so the selected label is shown. Forms with address fields should pass `setValue` to `PolyForm`, as they do for normal controlled updates.

## Read-only view mode

Set `isView` to render a separate, responsive data summary. It does not render the edit form's inputs, custom edit slots, or actions. Pass `values` to render directly from a data object; in that data-only mode, `control` and `errors` are optional. If you omit `values`, PolyForm reads the field values from React Hook Form's `control`.

```tsx
<PolyForm<LeadFormData> cards={cards} values={lead} isView />
```

```tsx
const {
  control,
  watch,
  formState: { errors },
} = useForm<LeadFormData>();
const values = watch();

<PolyForm
  cards={cards}
  control={control}
  errors={errors}
  values={values}
  isView={isViewMode}
/>;
```

The read-only presenter formats phone numbers with country flags, currency values with their currency symbol and flag, and addresses, date ranges, choices, ratings, colors, images, files, code, and key-value metadata with layouts tailored to each type. Passwords are masked. Numeric fields can name a related currency field to display currency formatting:

```tsx
{
  name: "priceRange",
  label: "Price range",
  type: FieldType.RangeSlider,
  currencyFieldName: "currency",
}
```

For custom fields, `viewContent(value, values)` can return the display content used in view mode. The example page includes an edit/view toggle and uses `watch()` so edits appear in the summary immediately.

## Supported field types

`Text`, `Email`, `Url`, `Phone`, `Password`, `Number`, `Date`, `DateRange`, `DateTime`, `Time`, `Select`, `Autocomplete`, `LazyAutocomplete`, `Textarea`, `RichText`, `Image`, `MultipleImage`, `MultipleFile`, `Code`, `Checkbox`, `MultiCheckbox`, `Radio`, `RadioGroup`, `MultiSelect`, `LeadLabels`, `Address`, `Switch`, `Currency`, `Slider`, `RangeSlider`, `Rating`, `EmojiText`, `Color`, `KeyValue`, and `KeyValueSelect`.

| Field types                                                     | Value / configuration                                                                                                                        |
| --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `Text`, `Email`, `Url`, `Phone`, `Password`, `Textarea`, `Code` | String values. Code supports TypeScript, JavaScript, Python, SQL, JSON, HTML, CSS, and plain text.                                           |
| `Number`, `Slider`, `Rating`                                    | Number values; `Rating` also accepts `null`. Configure sliders with `sliderMin`, `sliderMax`, `sliderStep`, `sliderMarks`, and `sliderUnit`. |
| `Date`, `DateTime`, `Time`                                      | Date values or `null`; `DateTimeValue` keeps the selected date and timezone together.                                                        |
| `DateRange`                                                     | One field stores a `DateRangeValue` object with `start` and `end` dates and uses a connected range picker.                                   |
| `Select`, `Autocomplete`, `LazyAutocomplete`, `Currency`        | Single values. Lazy options use `fetchOptions`; currency selection includes searchable currency choices.                                     |
| `MultiSelect`, `LeadLabels`                                     | Chip-based multi-values. `MultiSelectInput` renders a single-row (`44px`), white outlined searchable dropdown with emerald checkboxes, truncated pill chips, inline remove buttons, and a `+N` overflow badge (`maxVisibleTags`, default `2`). `LeadLabels` accepts `LeadLabelOption[]` and `leadLabelOptions`, with colored chips and label creation.             |
| `Checkbox`, `Switch`, `Radio`                                   | Boolean values.                                                                                                                              |
| `MultiCheckbox`, `RadioGroup`                                   | String or number choices from `options`; set `row: true` for a horizontal layout.                                                            |
| `Image`                                                         | One image value.                                                                                                                             |
| `MultipleImage`                                                 | `Record<string, string>` of image previews; select a batch together, inspect every preview, and remove individual images.                    |
| `MultipleFile`                                                  | `File[]` with selected file names, sizes, and per-file removal. Upload fields accept `maxFiles`, `maxSizeMB`, and `accept`.                  |
| `Address`                                                       | Address object. Supports built-in country, state, and city lookup when `country-state-city` is installed.                                    |
| `RichText`                                                      | HTML content from the rich-text editor.                                                                                                      |
| `EmojiText`                                                     | Searchable emoji picker with the full emoji list and cursor-aware insertion; `maxLength` sets the character limit.                           |
| `Color`                                                         | CSS color string such as hex or RGB, with a preview swatch.                                                                                  |
| `KeyValue`, `KeyValueSelect`                                    | `KeyValueEntry[]` metadata rows; the select variant supports shared or per-key `keyOptions`, `valueOptions`, and `valueOptionsByKey`.        |

See [`examples/vite-demo`](./examples/vite-demo) for a runnable form that renders every built-in field from one configuration array across separate cards. Its submit handler belongs to the application: the example uses React Hook Form's `handleSubmit` to show the values as JSON, and updates that JSON each time the form is submitted.

## Additional reusable components

These controls are exported from the package root for screens that need a focused component outside a `PolyForm` field array:

| Component                                                              | Use                                                                                                              |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `SearchInput`                                                          | Controlled search with optional submit and clear actions.                                                        |
| `ChoiceChipGroupInput`, `GroupedChoiceListInput`, `SegmentedTabsInput` | Single-choice chips, grouped choices, and accessible tab-like selection.                                         |
| `HierarchicalAutocompleteInput`                                        | Async tree browsing with parent navigation and leaf selection.                                                   |
| `NumberStepperInput`                                                   | Bounded numeric entry with increment, decrement, and optional max action.                                        |
| `ImageSlotsUpload`, `PackageAttachments`                               | Fixed image slots, including the five-slot package image variant.                                                |
| `PickupLocationQuantityManager`                                        | Controlled stock quantities for product or package locations; supply `renderGrid` to connect your location grid. |
| `WebsiteProjectEditor`                                                 | Borderless emerald-themed multi-file project editor with file explorer, syntax-highlighted code editor, and live preview (no outer card border or redundant header). |
| `ProductBasicInfoSection`, `ProductVariantsSection`                    | Focused product cards that accept the same field sections and React Hook Form state as `PolyForm`.               |
| `AndOrFilterBuilder`                                                   | Nested AND/OR condition editor that emits a `PolyFormFilterModel`.                                               |
| `SavedViewsNavigation`                                                 | Saved-view sidebar with selection, all-data view, filter-aware add/edit dialog, and delete callbacks.             |
| `ExpressCheckout`                                                      | Saved-payment selector with caller-supplied method data, labels, row rendering, and new-method content.          |
| `buildFilterSql`                                                       | Build SQL from a filter model with caller-defined base table, projections, and required join paths.               |
| `PaginationComponent`                                                  | Item count and page navigation.                                                                                  |
| `FileDropZone`, `CurrencyNumberInput`, `ColorSwatch`                   | Standalone file, currency amount, and color display controls.                                                    |
| `PolyFormContentCard`, `PolyFormCardGrid`, `PolyFormActionRow`, `PolyFormActionButton`, `PolyFormCheckboxOption` | Composable card, layout, action, and checkbox building blocks. |

### Navigation components

PolyForm also owns reusable application and content navigation components. Import them from the focused navigation entry point:

```tsx
import {
  EmailTemplateSidebarNavigation,
  FeatureSidebarNavigation,
  HorizontalTabsNavigation,
  NavTabButtons,
  PolyFormNavigation,
  WebsiteProjectSidebarNavigation,
} from "@simplishelf/polyform/navigation";
```

`PolyFormNavigation` composes a configurable header, profile menu, and collapsible sidebar. The feature and template sidebars take caller-owned items and callbacks; the project sidebar builds a selectable tree from file paths; horizontal tabs support icons, badges, keyboard navigation, and overflow scrolling. OpsCards now imports these components from PolyForm for its remaining screens.

The Vite demo includes interactive samples of these components, including async hierarchical options, controlled product sections, package images, pickup inventory, and a live website project editor.

### Table filters and SQL

`AndOrFilterBuilder` emits a filter model. `buildFilterSql(model, options)` can turn that model into a PostgreSQL-style query using your table and field mappings. It includes only joins needed by the selected columns and complete filter conditions. With no complete conditions, it omits `WHERE`; with a users base table and user-only projection, it emits no joins.

```tsx
import { buildFilterSql } from "@simplishelf/polyform";

const sql = buildFilterSql(filterModel, {
  from: { table: "users", alias: "u" },
  columns: [
    { field: "user.email", expression: "u.email", tableAlias: "u", type: "string" },
    { field: "product.title", expression: "p.title", tableAlias: "p", type: "string" },
  ],
  selectedFields: ["user.email"],
  joins: [
    { alias: "o", table: "orders", on: "o.user_id = u.id" },
    { alias: "oi", table: "order_items", on: "oi.order_id = o.id", requires: ["o"] },
    { alias: "p", table: "products", on: "p.id = oi.product_id", requires: ["oi"] },
  ],
});
```

`SavedViewsNavigation` is exported from the focused table entry point:

```tsx
import { SavedViewsNavigation } from "@simplishelf/polyform/tables";
```

It accepts caller-owned view data and filterable columns. `onSave` receives the
view name, notes, and filter model for both add and edit; `onDelete` and
`onSelect` let the host persist changes and apply the chosen view.

### Shared UI primitives

`OpsChip`, `OpsModal`, and the PolyForm toast API are available from the package root or the focused `@simplishelf/polyform/primitives` entry. `OpsChip` supports labels, status, count, list, dual-value, account-status, and address-preview layouts. `OpsModal` provides keyboard and focus handling, optional tabs, content sections, and caller-owned actions.

```tsx
import { OpsChip, OpsModal, ToastContainer, toast } from "@simplishelf/polyform";

<OpsChip kind="status" value="processing" tone="teal" />
<button onClick={() => toast.success("Changes saved.")}>Save</button>
<ToastContainer closeButtonAriaLabel="Close notification" />
```

Use `OpsModal` with `open`, `onClose`, and a required accessible `closeButtonLabel`. The Vite example has interactive samples for all three primitives under “Chips, Modals & Toasts.”

### Comment and chat components

The package root also exports `CommentComposer`, `AttachmentPicker`, `EmojiPicker`, `RatingPicker`, `ReplyRolePicker`, and `ChatProviderControls`. `CommentComposer` can compose attachment, emoji, and rating controls in a comment, review, or chat flow:

```tsx
import { CommentComposer } from "@simplishelf/polyform";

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
/>;
```

### Button and wallet components

The package root and `@simplishelf/polyform/buttons` entry point export the button families together:

| Group | Exports |
|---|---|
| Styled actions | `PolyFormButton`, `BlueButton`, `RedButton`, `GrayButton`, `LinkButton`, `GridActionBar`, `GridActionButton` |
| Material UI primitives | `AppButton`, `AppButtonBase`, `AppButtonGroup`, `AppToggleButton`, `AppToggleButtonGroup`, `AppLink` |
| Icon and floating actions | `IconButton`, `AppIconButton`, `AppFab` |
| Pressable adapters | `PolyFormPressable`, `OpsPressable`, `StorefrontPressable` |
| Wallet buttons | `ApplePayButton`, `GooglePayButton`, `PayPalButton`, `KlarnaButton`, `RazorpayButton`, `PaymentWalletGroup` |

The demo groups these by use and provides working click feedback for each.
