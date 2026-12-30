import { useState } from "react";
import { Paper } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import { useForm } from "react-hook-form";
import {
  ApplePayButton,
  AppButton,
  AppButtonBase,
  AppButtonGroup,
  AppFab,
  AppIconButton,
  AppLink,
  AppToggleButton,
  AppToggleButtonGroup,
  BlueButton,
  AttachmentPicker,
  ChatProviderControls,
  ChoiceChipGroupInput,
  ColorSwatch,
  CommentComposer,
  CurrencyNumberInput,
  FieldType,
  FileDropZone,
  GooglePayButton,
  GrayButton,
  GroupedChoiceListInput,
  GridActionBar,
  GridActionButton,
  HierarchicalAutocompleteInput,
  ImageSlotsUpload,
  IconButton,
  LinkButton,
  KlarnaButton,
  MultiSelectInput,
  NumberStepperInput,
  OpsPressable,
  PackageAttachments,
  PayPalButton,
  PaginationComponent,
  PaymentWalletGroup,
  PickupLocationQuantityManager,
  PolyFormActionButton,
  PolyFormActionRow,
  PolyFormCheckboxOption,
  PolyFormContentCard,
  PolyFormPressable,
  PolyFormButton,
  PolyFormText,
  ProductBasicInfoSection,
  ProductVariantsSection,
  RazorpayButton,
  EmojiPicker,
  RatingPicker,
  RedButton,
  ReplyRolePicker,
  SearchInput,
  SegmentedTabsInput,
  StorefrontPressable,
  WebsiteProjectEditor,
  type FieldConfig,
  type PackageLocationData,
  type PickupLocationGridProps,
  type ThreadCraftReplyAuthorType,
  type ThreadCraftAttachment,
  type ThreadCraftSubmitPayload,
  type WebsiteProject,
} from "@simplishelf/polyform";
import "../styles/AdditionalComponentsShowcase.scss";

interface DemoCategory {
  id: number;
  parentId: number | null;
  name: string;
  path: string;
  leaf: boolean;
}

interface ProductSectionsValues {
  productName: string;
  productWebsite: string;
  sku: string;
  availableQuantity: number;
}

const categoryTree: DemoCategory[] = [
  { id: 1, parentId: null, name: "Apparel", path: "Apparel", leaf: false },
  {
    id: 2,
    parentId: null,
    name: "Accessories",
    path: "Accessories",
    leaf: false,
  },
  {
    id: 3,
    parentId: null,
    name: "Home goods",
    path: "Home goods",
    leaf: false,
  },
  {
    id: 11,
    parentId: 1,
    name: "Outerwear",
    path: "Apparel / Outerwear",
    leaf: true,
  },
  { id: 12, parentId: 1, name: "Shirts", path: "Apparel / Shirts", leaf: true },
  { id: 21, parentId: 2, name: "Bags", path: "Accessories / Bags", leaf: true },
  { id: 22, parentId: 2, name: "Hats", path: "Accessories / Hats", leaf: true },
  {
    id: 31,
    parentId: 3,
    name: "Lighting",
    path: "Home goods / Lighting",
    leaf: true,
  },
  {
    id: 32,
    parentId: 3,
    name: "Tableware",
    path: "Home goods / Tableware",
    leaf: true,
  },
];

const fetchDemoCategories = (
  parentId: number | null,
): Promise<DemoCategory[]> =>
  Promise.resolve(categoryTree.filter((category) => category.parentId === parentId));

const makePreviewImage = (title: string, color: string): string =>
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect width="320" height="200" rx="20" fill="${color}"/><circle cx="260" cy="50" r="26" fill="#fff" fill-opacity=".46"/><text x="24" y="155" fill="#fff" font-family="Arial,sans-serif" font-size="24" font-weight="700">${title}</text></svg>`,
  )}`;

const initialWebsiteProject: WebsiteProject = {
  folders: ["assets", "components", "data", "pages", "scripts", "styles"],
  files: [
    {
      path: "index.html",
      content: `<!doctype html>\n<html lang="en">\n  <head>\n    <meta charset="utf-8" />\n    <meta name="viewport" content="width=device-width, initial-scale=1" />\n    <title>Northstar Goods</title>\n    <link rel="stylesheet" href="styles/main.css" />\n  </head>\n  <body>\n    <main>\n      <p class="eyebrow">Small batch · thoughtful design</p>\n      <h1>Northstar Goods</h1>\n      <p>Useful things, made to last.</p>\n      <a href="/products">Explore the collection</a>\n    </main>\n  </body>\n</html>`,
      contentEncoding: "UTF-8",
      contentType: "text/html",
    },
    {
      path: "styles/main.css",
      content: `body { margin: 0; font-family: system-ui, sans-serif; background: #f4f7f6; color: #18312e; }\nmain { max-width: 42rem; margin: 12vh auto; padding: 2rem; }\n.eyebrow { color: #087d70; text-transform: uppercase; letter-spacing: .12em; }\na { color: #087d70; }`,
      contentEncoding: "UTF-8",
      contentType: "text/css",
    },
  ],
};

const LocationQuantityGrid = ({
  value,
  onChange,
  assignedLocationIds,
  disabled,
}: PickupLocationGridProps): JSX.Element => (
  <div className="demo-library__location-grid">
    {(assignedLocationIds ?? []).map((locationId) => {
      const key = String(locationId);
      const quantity = value[key]?.quantity ?? 0;
      const locationName =
        locationId === 101 ? "New York studio" : "Austin warehouse";
      return (
        <div className="demo-library__location-row" key={locationId}>
          <div className="demo-library__location-copy">
            <strong>{locationName}</strong>
            <span>Location #{locationId}</span>
          </div>
          <NumberStepperInput
            ariaLabel={`${locationName} quantity`}
            min={0}
            max={500}
            size="compact"
            value={quantity}
            disabled={disabled}
            onChange={(nextQuantity) =>
              onChange({
                ...value,
                [key]: { ...value[key], quantity: nextQuantity },
              })
            }
          />
        </div>
      );
    })}
  </div>
);

export function AdditionalComponentsShowcase(): JSX.Element {
  const [searchQuery, setSearchQuery] = useState("canvas tote");
  const [searchResult, setSearchResult] = useState("");
  const [selectedTab, setSelectedTab] = useState("overview");
  const [selectedChip, setSelectedChip] = useState<string | number>("ready");
  const [selectedGroup, setSelectedGroup] = useState("starter");
  const [categoryId, setCategoryId] = useState(21);
  const [categoryLabel, setCategoryLabel] = useState("Accessories / Bags");
  const [stepperValue, setStepperValue] = useState(3);
  const [packageImages, setPackageImages] = useState<string[]>([
    makePreviewImage("Front", "#3458c8"),
    makePreviewImage("Detail", "#14a89d"),
  ]);
  const [locationStock, setLocationStock] = useState<Record<number, number>>({
    101: 12,
    205: 6,
  });
  const [websiteProject, setWebsiteProject] = useState(initialWebsiteProject);
  const [threadRole, setThreadRole] =
    useState<ThreadCraftReplyAuthorType>("customer");
  const [threadAttachments, setThreadAttachments] = useState<
    ThreadCraftAttachment[]
  >([]);
  const [chosenEmoji, setChosenEmoji] = useState("");
  const [lastComment, setLastComment] = useState("");
  const [commentRating, setCommentRating] = useState(0);
  const [selectedProvider, setSelectedProvider] = useState("openai");
  const [selectedModel, setSelectedModel] = useState("gpt-4.1-mini");
  const [rating, setRating] = useState(4);
  const [currentPage, setCurrentPage] = useState(2);
  const [pageSize, setPageSize] = useState(10);
  const [standaloneMultiSelect, setStandaloneMultiSelect] = useState<
    Array<string | number>
  >(["stripe", "razorpay", "paypal", "gpay"]);
  const [demoPrice, setDemoPrice] = useState("189.50");
  const [demoCurrency, setDemoCurrency] = useState("USD");
  const [selectedSwatchColor, setSelectedSwatchColor] = useState("#087d70");
  const [droppedFile, setDroppedFile] = useState<File | null>(null);
  const [slotImages, setSlotImages] = useState<string[]>([
    "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=400&q=80",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80",
    "",
    "",
  ]);
  const [checkboxOptionChecked, setCheckboxOptionChecked] = useState(true);
  const [buttonMode, setButtonMode] = useState<"edit" | "view">("edit");
  const [buttonMessage, setButtonMessage] = useState(
    "Choose an action to see it respond.",
  );
  const productForm = useForm<ProductSectionsValues>({
    defaultValues: {
      productName: "Northstar canvas tote",
      productWebsite: "https://northstargoods.example/tote",
      sku: "NSG-TOTE-001",
      availableQuantity: 18,
    },
  });
  const productBasicFields: FieldConfig<ProductSectionsValues>[] = [
    {
      name: "productName",
      label: "Product name",
      type: FieldType.Text,
      required: true,
      placeholder: "Enter product name",
      value: productForm.watch("productName"),
      onChange: (value) => productForm.setValue("productName", String(value ?? "")),
    },
    {
      name: "productWebsite",
      label: "Product website",
      type: FieldType.Url,
      placeholder: "https://example.com",
      value: productForm.watch("productWebsite"),
      onChange: (value) => productForm.setValue("productWebsite", String(value ?? "")),
    },
  ];
  const productVariantFields: FieldConfig<ProductSectionsValues>[] = [
    {
      name: "sku",
      label: "SKU",
      type: FieldType.Text,
      placeholder: "NSG-001",
      value: productForm.watch("sku"),
      onChange: (value) => productForm.setValue("sku", String(value ?? "")),
    },
    {
      name: "availableQuantity",
      label: "Available quantity",
      type: FieldType.Number,
      placeholder: "0",
      value: productForm.watch("availableQuantity"),
      onChange: (value) => productForm.setValue("availableQuantity", Number(value ?? 0)),
    },
  ];

  const handleLocationStockChange = (
    next: Record<number, number> | Record<number, PackageLocationData>,
  ): void => {
    const quantities: Record<number, number> = {};
    Object.entries(next).forEach(([id, location]) => {
      quantities[Number(id)] =
        typeof location === "number" ? location : location.quantity;
    });
    setLocationStock(quantities);
  };

  const handleCommentSubmit = (
    payload: ThreadCraftSubmitPayload,
  ): Promise<void> => {
    setLastComment(payload.text || "An attachment was submitted.");
    setCommentRating(0);
    return Promise.resolve();
  };

  return (
    <section className="demo-library" aria-labelledby="demo-library-title">
      <header className="demo-library__intro">
        <PolyFormText component="h2" variant="h4" id="demo-library-title">
          More PolyForm components
        </PolyFormText>
        <PolyFormText color="text.secondary">
          Standalone inputs, product sections, messaging tools, and action
          components from the package.
        </PolyFormText>
      </header>

      <div className="demo-library__grid">
        <Paper className="demo-library__card" elevation={0}>
          <div className="demo-library__card-heading">
            <PolyFormText component="h3" variant="h6">
              Standalone controls
            </PolyFormText>
            <PolyFormText color="text.secondary" variant="body2">
              Compose accessible controls directly when a full PolyForm field
              config is not needed.
            </PolyFormText>
          </div>
          <div className="demo-library__control-grid">
            <div className="demo-library__control">
              <PolyFormText component="h4" variant="subtitle2">
                Search input
              </PolyFormText>
              <SearchInput
                value={searchQuery}
                placeholder="Search the catalog"
                onChange={setSearchQuery}
                onSearch={() =>
                  setSearchResult(`Showing matches for “${searchQuery}”.`)
                }
                onClear={() => {
                  setSearchQuery("");
                  setSearchResult("");
                }}
                inputAriaLabel="Search the catalog"
              />
              {searchResult && (
                <span className="demo-library__feedback">{searchResult}</span>
              )}
            </div>
            <div className="demo-library__control">
              <PolyFormText component="h4" variant="subtitle2">
                Hierarchical category browser
              </PolyFormText>
              <HierarchicalAutocompleteInput<DemoCategory>
                value={categoryId}
                onChange={(nextId) => {
                  setCategoryId(nextId);
                  setCategoryLabel(
                    categoryTree.find((category) => category.id === nextId)
                      ?.path ?? "",
                  );
                }}
                fetchOptions={fetchDemoCategories}
                getOptionId={(option) => option.id}
                getOptionName={(option) => option.name}
                getOptionPath={(option) => option.path}
                isOptionLeaf={(option) => option.leaf}
                initialSelectedLabel={categoryLabel}
                label="Product category"
                placeholder="Browse categories"
              />
              <span className="demo-library__feedback">
                Selected category ID: {categoryId}
              </span>
            </div>
            <div className="demo-library__control">
              <PolyFormText component="h4" variant="subtitle2">
                Grouped choice list
              </PolyFormText>
              <GroupedChoiceListInput
                ariaLabel="Choose a product plan"
                value={selectedGroup}
                onChange={setSelectedGroup}
                groups={[
                  {
                    label: "Popular plans",
                    options: [
                      { value: "starter", label: "Starter" },
                      { value: "growth", label: "Growth" },
                    ],
                  },
                  {
                    label: "Advanced",
                    options: [{ value: "enterprise", label: "Enterprise" }],
                  },
                ]}
              />
            </div>
            <div className="demo-library__control">
              <PolyFormText component="h4" variant="subtitle2">
                Segmented tabs
              </PolyFormText>
              <SegmentedTabsInput
                ariaLabel="Product listing view"
                value={selectedTab}
                onChange={setSelectedTab}
                options={[
                  { value: "overview", label: "Overview" },
                  { value: "details", label: "Details" },
                  { value: "activity", label: "Activity" },
                ]}
              />
              <span className="demo-library__feedback">
                Showing {selectedTab} content
              </span>
            </div>
            <div className="demo-library__control">
              <PolyFormText component="h4" variant="subtitle2">
                Color-aware choice chips
              </PolyFormText>
              <ChoiceChipGroupInput
                ariaLabel="Product status"
                value={selectedChip}
                onChange={setSelectedChip}
                options={[
                  {
                    value: "ready",
                    label: "Ready",
                    backgroundColor: "#e1f4ef",
                    textColor: "#087d70",
                    swatchColor: "#087d70",
                  },
                  {
                    value: "draft",
                    label: "Draft",
                    backgroundColor: "#fff1d6",
                    textColor: "#925b00",
                    swatchColor: "#d68b00",
                  },
                  {
                    value: "paused",
                    label: "Paused",
                    backgroundColor: "#f0edff",
                    textColor: "#6347ad",
                    swatchColor: "#7658cc",
                  },
                ]}
              />
            </div>
            <div className="demo-library__control">
              <PolyFormText component="h4" variant="subtitle2">
                Quantity stepper
              </PolyFormText>
              <NumberStepperInput
                ariaLabel="Demo quantity"
                min={1}
                max={12}
                step={1}
                value={stepperValue}
                onChange={setStepperValue}
                maxActionLabel="Max"
                onMaxClick={() => setStepperValue(12)}
              />
            </div>
          </div>
        </Paper>

        <Paper className="demo-library__card" elevation={0}>
          <div className="demo-library__card-heading">
            <PolyFormText component="h3" variant="h6">
              Product sections
            </PolyFormText>
            <PolyFormText color="text.secondary" variant="body2">
              Focused wrappers for composing a product editor from reusable
              PolyForm sections.
            </PolyFormText>
          </div>
          <ProductBasicInfoSection
            header="Basic information"
            subtitle="A focused product details card."
            sections={[{ fields: productBasicFields }]}
            control={productForm.control}
            errors={productForm.formState.errors}
            setValue={productForm.setValue}
            trigger={productForm.trigger}
          />
          <ProductVariantsSection
            header="Variant and inventory"
            subtitle="A separate card using the same form state."
            sections={[{ fields: productVariantFields }]}
            control={productForm.control}
            errors={productForm.formState.errors}
            setValue={productForm.setValue}
            trigger={productForm.trigger}
          />
        </Paper>

        <Paper className="demo-library__card" elevation={0}>
          <div className="demo-library__card-heading">
            <PolyFormText component="h3" variant="h6">
              Package images and pickup inventory
            </PolyFormText>
            <PolyFormText color="text.secondary" variant="body2">
              Fixed package image slots and a controlled multi-location quantity
              manager.
            </PolyFormText>
          </div>
          <div className="demo-library__inventory-grid">
            <div className="demo-library__control">
              <PolyFormText component="h4" variant="subtitle2">
                Package attachments
              </PolyFormText>
              <PackageAttachments
                values={packageImages}
                onChange={setPackageImages}
              />
            </div>
            <div className="demo-library__control">
              <PolyFormText component="h4" variant="subtitle2">
                Pickup location quantities
              </PolyFormText>
              <PickupLocationQuantityManager
                value={locationStock}
                onChange={handleLocationStockChange}
                currency="USD"
                required
                renderGrid={(props) => <LocationQuantityGrid {...props} />}
              />
            </div>
          </div>
        </Paper>

        <Paper
          className="demo-library__card demo-library__card--wide"
          elevation={0}
        >
          <div className="demo-library__card-heading">
            <PolyFormText component="h3" variant="h6">
              Website project editor
            </PolyFormText>
            <PolyFormText color="text.secondary" variant="body2">
              A multi-file editor with a live preview and project structure
              controls.
            </PolyFormText>
          </div>
          <WebsiteProjectEditor
            value={websiteProject}
            onChange={setWebsiteProject}
            previewHeight={420}
            maxFiles={20}
          />
        </Paper>

        <Paper className="demo-library__card" elevation={0}>
          <div className="demo-library__card-heading">
            <PolyFormText component="h3" variant="h6">
              Messaging and review components
            </PolyFormText>
            <PolyFormText color="text.secondary" variant="body2">
              CommentComposer brings emoji, attachment, and rating controls
              together.
            </PolyFormText>
          </div>
          <CommentComposer
            variant="review"
            showRating
            allowRatingInput
            ratingValue={commentRating}
            onRatingChange={setCommentRating}
            allowAttachments
            allowEmoji
            newCommentAuthorType="customer"
            identityFields={{
              authorName: { label: "Name", value: "Avery Morgan" },
              authorEmail: {
                label: "Email",
                value: "avery.morgan@example.com",
                keyboardType: "email-address",
              },
            }}
            replyingTo={null}
            onCancelReply={() => undefined}
            onSubmit={handleCommentSubmit}
          />
          {lastComment && (
            <span className="demo-library__feedback">
              Last submitted: {lastComment}
            </span>
          )}
          <div className="demo-library__thread-controls">
            <div className="demo-library__control">
              <PolyFormText component="h4" variant="subtitle2">
                Standalone composer tools
              </PolyFormText>
              <div className="demo-library__composer-tools">
                <AttachmentPicker
                  attachments={threadAttachments}
                  onChange={setThreadAttachments}
                />
                <EmojiPicker onSelect={setChosenEmoji} />
              </div>
              <span className="demo-library__feedback">
                {threadAttachments.length} attachment(s)
                {chosenEmoji
                  ? ` · last emoji ${chosenEmoji}`
                  : " · choose an emoji"}
              </span>
            </div>
            <div className="demo-library__control">
              <PolyFormText component="h4" variant="subtitle2">
                Rating and reply role
              </PolyFormText>
              <ReplyRolePicker
                variant="review"
                value={threadRole}
                onChange={setThreadRole}
              />
              <RatingPicker value={rating} onChange={setRating} />
            </div>
          </div>
          <ChatProviderControls
            providers={[
              {
                id: "openai",
                label: "OpenAI",
                models: [
                  { id: "gpt-4.1-mini", label: "GPT 4.1 mini" },
                  { id: "gpt-4.1", label: "GPT 4.1" },
                ],
              },
              {
                id: "anthropic",
                label: "Anthropic",
                models: [{ id: "claude-sonnet", label: "Claude Sonnet" }],
              },
            ]}
            showApiKeyInput={false}
            selectedProvider={selectedProvider}
            selectedModel={selectedModel}
            onProviderChange={setSelectedProvider}
            onModelChange={setSelectedModel}
          />
        </Paper>

        <Paper className="demo-library__card" elevation={0}>
          <div className="demo-library__card-heading">
            <PolyFormText component="h3" variant="h6">
              Buttons and actions
            </PolyFormText>
            <PolyFormText color="text.secondary" variant="body2">
              Reusable button variants, grid action bars, and pagination.
            </PolyFormText>
          </div>
          <div className="demo-library__button-section">
            <PolyFormText component="h4" variant="subtitle2">
              Styled actions
            </PolyFormText>
            <div className="demo-library__button-row">
              <PolyFormButton
                variant="primary"
                onClick={() =>
                  setButtonMessage("Primary PolyForm action selected.")
                }
              >
                Primary
              </PolyFormButton>
              <PolyFormButton
                variant="outlined"
                onClick={() =>
                  setButtonMessage("Outlined PolyForm action selected.")
                }
              >
                Outlined
              </PolyFormButton>
              <BlueButton
                size="small"
                onClick={() => setButtonMessage("BlueButton selected.")}
              >
                Blue action
              </BlueButton>
              <RedButton
                size="small"
                onClick={() => setButtonMessage("RedButton selected.")}
              >
                Remove
              </RedButton>
              <GrayButton
                size="small"
                onClick={() => setButtonMessage("GrayButton selected.")}
              >
                Cancel
              </GrayButton>
              <LinkButton
                size="small"
                onClick={() => setButtonMessage("LinkButton selected.")}
              >
                Secondary action
              </LinkButton>
              <PolyFormPressable
                accessibilityLabel="Save a draft"
                className="demo-library__pressable"
                onPress={() => setButtonMessage("Draft saved.")}
              >
                Save draft
              </PolyFormPressable>
              <OpsPressable
                className="demo-library__pressable"
                onClick={() => setButtonMessage("OpsPressable selected.")}
              >
                OpsPressable
              </OpsPressable>
              <StorefrontPressable
                className="demo-library__pressable"
                accessibilityLabel="Open storefront preview"
                onPress={() =>
                  setButtonMessage("StorefrontPressable selected.")
                }
              >
                StorefrontPressable
              </StorefrontPressable>
            </div>
            <GridActionBar>
              <GridActionButton
                appearance="secondary"
                onClick={() => setButtonMessage("Import action selected.")}
              >
                Import
              </GridActionButton>
              <GridActionButton
                appearance="primary"
                onClick={() => setButtonMessage("Add action selected.")}
              >
                Add item
              </GridActionButton>
            </GridActionBar>
          </div>
          <div className="demo-library__control-grid">
            <div className="demo-library__button-section">
              <PolyFormText component="h4" variant="subtitle2">
                MUI button primitives
              </PolyFormText>
              <div className="demo-library__button-row">
                <AppButton
                  size="small"
                  variant="contained"
                  onClick={() => setButtonMessage("AppButton selected.")}
                >
                  AppButton
                </AppButton>
                <AppButtonBase
                  className="demo-library__base-button"
                  onClick={() => setButtonMessage("AppButtonBase selected.")}
                >
                  AppButtonBase
                </AppButtonBase>
                <AppButtonGroup
                  size="small"
                  variant="outlined"
                  aria-label="Button group example"
                >
                  <AppButton
                    onClick={() => setButtonMessage("Previous selected.")}
                  >
                    Previous
                  </AppButton>
                  <AppButton onClick={() => setButtonMessage("Next selected.")}>
                    Next
                  </AppButton>
                </AppButtonGroup>
                <AppToggleButtonGroup
                  exclusive
                  size="small"
                  value={buttonMode}
                  aria-label="Button display mode"
                  onChange={(_event, nextMode) => {
                    if (nextMode) setButtonMode(nextMode);
                  }}
                >
                  <AppToggleButton value="edit">Edit</AppToggleButton>
                  <AppToggleButton value="view">View</AppToggleButton>
                </AppToggleButtonGroup>
                <AppLink
                  href="https://github.com/nahushr/polyform"
                  underline="hover"
                  onClick={(event) => {
                    event.preventDefault();
                    setButtonMessage("AppLink selected.");
                  }}
                >
                  AppLink
                </AppLink>
              </div>
            </div>
            <div className="demo-library__button-section">
              <PolyFormText component="h4" variant="subtitle2">
                Icon buttons and FAB
              </PolyFormText>
              <div className="demo-library__icon-row">
                <IconButton
                  color="primary"
                  aria-label="Edit record"
                  title="Edit record"
                  onClick={() => setButtonMessage("IconButton selected.")}
                >
                  <EditOutlinedIcon />
                </IconButton>
                <AppIconButton
                  color="error"
                  aria-label="Delete record"
                  title="Delete record"
                  onClick={() => setButtonMessage("AppIconButton selected.")}
                >
                  <DeleteOutlineIcon />
                </AppIconButton>
                <AppFab
                  color="primary"
                  size="small"
                  aria-label="Add item"
                  onClick={() => setButtonMessage("AppFab selected.")}
                >
                  <AddIcon />
                </AppFab>
              </div>
            </div>
          </div>
          <div className="demo-library__control">
            <PolyFormText component="h4" variant="subtitle2">
              Payment wallet button styles
            </PolyFormText>
            <PaymentWalletGroup>
              <ApplePayButton
                size="small"
                onPress={() =>
                  setButtonMessage("Apple Pay button preview selected.")
                }
              />
              <GooglePayButton
                size="small"
                onPress={() =>
                  setButtonMessage("Google Pay button preview selected.")
                }
              />
              <PayPalButton
                size="small"
                onPress={() =>
                  setButtonMessage("PayPal button preview selected.")
                }
              />
              <KlarnaButton
                size="small"
                onPress={() =>
                  setButtonMessage("Klarna button preview selected.")
                }
              />
              <RazorpayButton
                size="small"
                onPress={() =>
                  setButtonMessage("Razorpay button preview selected.")
                }
              />
            </PaymentWalletGroup>
          </div>
          <span className="demo-library__feedback">{buttonMessage}</span>
          <div className="demo-library__control">
            <PolyFormText component="h4" variant="subtitle2">
              Pagination
            </PolyFormText>
            <div className="demo-library__pagination">
              <PaginationComponent
                totalItems={48}
                currentPage={currentPage}
                pageSize={pageSize}
                itemLabel="products"
                onPageChange={(_event, page) => setCurrentPage(page)}
                onPageSizeChange={(nextPageSize) => {
                  setPageSize(nextPageSize);
                  setCurrentPage(1);
                }}
              />
            </div>
          </div>
        </Paper>

        <Paper
          className="additional-showcase__card additional-showcase__card--wide"
          elevation={0}
        >
          <div className="additional-showcase__card-head">
            <PolyFormText variant="h6">
              New standalone controls &amp; layout cards
            </PolyFormText>
            <PolyFormText variant="body2">
              Single-row MultiSelectInput, CurrencyNumberInput, ColorSwatch,
              FileDropZone, ImageSlotsUpload, and PolyFormCards helpers.
            </PolyFormText>
          </div>
          <div className="additional-showcase__stack">
            <div className="additional-showcase__layout-controls">
              <MultiSelectInput
                label="Payment gateways (single-row)"
                placeholder="Select gateways..."
                options={[
                  { value: "stripe", label: "Stripe" },
                  { value: "razorpay", label: "Razorpay" },
                  { value: "paypal", label: "PayPal" },
                  { value: "gpay", label: "Google Pay" },
                  { value: "applepay", label: "Apple Pay" },
                  { value: "klarna", label: "Klarna" },
                ]}
                value={standaloneMultiSelect}
                onChange={setStandaloneMultiSelect}
              />

              <div className="additional-showcase__currency-control">
                <CurrencyNumberInput
                  label="Unit price"
                  currency={demoCurrency}
                  value={demoPrice}
                  onChange={(event) => setDemoPrice(event.target.value)}
                />
                <select
                  className="additional-showcase__currency-select"
                  aria-label="Demo currency"
                  value={demoCurrency}
                  onChange={(event) => setDemoCurrency(event.target.value)}
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                  <option value="INR">INR</option>
                </select>
              </div>
            </div>

            <div className="additional-showcase__swatches">
              <span className="additional-showcase__swatches-label">
                ColorSwatch:
              </span>
              {[
                "#087d70",
                "#17563d",
                "#2563eb",
                "#7c3aed",
                "#d97706",
                "#b91c1c",
              ].map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => setSelectedSwatchColor(hex)}
                  aria-label={`Select color ${hex}`}
                  className={`additional-showcase__swatch-option${selectedSwatchColor === hex ? " additional-showcase__swatch-option--selected" : ""}`}
                >
                  <ColorSwatch color={hex} />
                  <span>{hex}</span>
                </button>
              ))}
            </div>

            <div className="additional-showcase__upload-grid">
              <div>
                <PolyFormText variant="subtitle2" gutterBottom>
                  FileDropZone
                </PolyFormText>
                <FileDropZone
                  accept=".csv,.xlsx,.pdf"
                  maxSizeMB={5}
                  currentFile={droppedFile}
                  onFileSelect={(file) => setDroppedFile(file)}
                  onFileClear={() => setDroppedFile(null)}
                />
              </div>
              <div>
                <ImageSlotsUpload
                  headerLabel="ImageSlotsUpload (4 slots)"
                  slots={[
                    { label: "Front", required: true },
                    { label: "Back" },
                    { label: "Detail" },
                    { label: "Lifestyle" },
                  ]}
                  values={slotImages}
                  onChange={setSlotImages}
                />
              </div>
            </div>

            <PolyFormContentCard
              title="PolyFormContentCard"
              subtitle="Reusable framed card with PolyFormCheckboxOption and PolyFormActionRow."
              testId="demo-polyform-content-card"
            >
              <div className="additional-showcase__option-stack">
                <PolyFormCheckboxOption
                  checked={checkboxOptionChecked}
                  onChange={setCheckboxOptionChecked}
                  label="Enable automatic inventory sync"
                />
                <PolyFormActionRow>
                  <PolyFormActionButton
                    type="button"
                    appearance="secondary"
                    onClick={() => setCheckboxOptionChecked(false)}
                  >
                    Reset
                  </PolyFormActionButton>
                  <PolyFormActionButton
                    type="button"
                    onClick={() => setCheckboxOptionChecked(true)}
                  >
                    Apply changes
                  </PolyFormActionButton>
                </PolyFormActionRow>
              </div>
            </PolyFormContentCard>
          </div>
        </Paper>
      </div>
    </section>
  );
}
