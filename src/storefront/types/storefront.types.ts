export type Product = {
  productId: number;
  title?: string;
  descriptionHtml?: string;
  brand?: string;
  color?: string;
  colorLabel?: string;
  condition?: string;
  sizeLabel?: string;
  countryOfManufacture?: string;
  model?: string;
  upc?: string;
  price?: number | string;
  currency?: string;
  discount?: number | string;
  isDiscountPercent?: boolean;
  itemModified?: boolean;
  isAlcohol?: boolean;
  isHazardous?: boolean;
  itemAvailableFromTimezone?: string;
  length?: number | string;
  breadth?: number | string;
  height?: number | string;
  weightKgs?: number | string;
  categoryPath?: string;
  mainImageUrl?: string;
  imageUrls?: string[];
  availableQuantity?: number | null;
  taxCategory?: string;
  sku?: string;
  hsCode?: string;
  certificate?: string;
  expiryDate?: string;
  dateOfManufacture?: string;
  modificationHtml?: string;
  isFragile?: boolean;
  minOrderQuantity?: number;
  maxOrderQuantity?: number;
  requiresShipping?: boolean;
  warrantyInformation?: string;
  returnWindowDays?: number;
  notes?: string;
  returnPolicies?: Array<{
    productReturnPolicyId?: number;
    returnPolicy?: string;
    returnWindowDays?: number;
    effectiveDate?: string;
  }>;
  category?: {
    categoryId?: number;
    name?: string;
    notes?: string;
    fullPath?: string;
  };
  variants?: ProductVariant[];
};

export type ProductVariant = {
  productVariantId: number;
  isDeleted?: boolean;
  productId?: number;
  sizeLabel?: string;
  availableQuantity?: number;
  descriptionHtml?: string;
  color?: string;
  colorLabel?: string;
  certificate?: string;
  sku?: string;
  hsCode?: string;
  expiryDate?: string;
  dateOfManufacture?: string;
  condition?: string;
  countryOfManufacture?: string;
  model?: string;
  itemModified?: boolean;
  isAlcohol?: boolean;
  isHazardous?: boolean;
  upc?: string;
  modificationHtml?: string;
  price?: number | string;
  currency?: string;
  discount?: number | string;
  isDiscountPercent?: boolean;
  length?: number | string;
  breadth?: number | string;
  height?: number | string;
  weightKgs?: number | string;
  itemAvailableFrom?: string;
  itemAvailableFromTimezone?: string;
  images?: Record<string, string>;
};

export type CatalogResponse = {
  data?: Product[];
  totalDataCount?: number;
};

export type BrandingResponse = {
  domain?: string;
  clientName?: string;
  logoUrl?: string;
  supportEmail?: string;
  googleClientId?: string;
  storefrontFeatures?: string[];
  productIds?: number[];
  paymentMethods?: string[];
  filterOptions?: string[];
  sortOptions?: string[];
  themeColor?: string;
  themeMode?: "SYSTEM" | "LIGHT" | "DARK";
  themeToggleEnabled?: boolean;
  homePageHtml?: string;
};

export type FilterValue = {
  column: string;
  operator: string;
  value: string | number | boolean;
};

export type SortOption = {
  value: string;
  label: string;
  direction: "asc" | "desc";
};

export type AuthMode = "login" | "signup" | "2fa_challenge";

export type Session = {
  token: string;
  refreshToken?: string;
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
};

export type GuestState = {
  cart: Record<string, number>;
  favourites: number[];
};

export type CartItem = {
  cartItemId?: number;
  productVariantId?: number;
  variant?: ProductVariant;
  quantity: number;
  product: Product;
};

export type CartResponse = {
  items?: CartItem[];
  totalUnits?: number;
};

export type FavouriteResponse = {
  favouriteId?: number;
  product: Product;
};

export type GoogleProfileDebug = {
  names?: unknown;
  photos?: unknown;
  birthdays?: unknown;
  emailAddresses?: unknown;
};

export type AuthResponse = {
  token?: string;
  refreshToken?: string;
  requires2fa?: boolean;
  tempToken?: string;
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  clientId: number;
  role: string;
  domain: string;
  googleProfileDebug?: GoogleProfileDebug;
};

export type StringSetter = (value: string) => void;
export type BooleanSetter = (value: boolean | null) => void;

export type FilterForm = {
  search: string;
  setSearch: StringSetter;
  description: string;
  setDescription: StringSetter;
  selectedBrands: string[];
  setSelectedBrands: (brands: string[]) => void;
  availableBrands: string[];
  selectedConditions: string[];
  setSelectedConditions: (conditions: string[]) => void;
  availableConditions: string[];
  selectedColors: string[];
  setSelectedColors: (colors: string[]) => void;
  availableColors: Array<{ name: string; hex: string }>;
  selectedSizes: string[];
  setSelectedSizes: (sizes: string[]) => void;
  availableSizes: string[];
  category: string;
  setCategory: StringSetter;
  minPrice: string;
  setMinPrice: StringSetter;
  maxPrice: string;
  setMaxPrice: StringSetter;
  minDiscount: string;
  setMinDiscount: StringSetter;
  maxDiscount: string;
  setMaxDiscount: StringSetter;
  maxDimension: string;
  setMaxDimension: StringSetter;
  minWeight: string;
  setMinWeight: StringSetter;
  maxWeight: string;
  setMaxWeight: StringSetter;
  isAlcohol: boolean | null;
  setIsAlcohol: BooleanSetter;
  isHazardous: boolean | null;
  setIsHazardous: BooleanSetter;
};

export type AuthModel = {
  authOpen: boolean;
  authMode: AuthMode;
  authBusy: boolean;
  authError: string;
  setAuthError: StringSetter;
  email: string;
  setEmail: StringSetter;
  firstName: string;
  setFirstName: StringSetter;
  lastName: string;
  setLastName: StringSetter;
  phone: string;
  setPhone: StringSetter;
  dob: string;
  setDob: StringSetter;
  password: string;
  setPassword: StringSetter;
  confirmPassword: string;
  setConfirmPassword: StringSetter;
  turnstileToken: string;
  setTurnstileToken: StringSetter;
  twoFactorCode: string;
  setTwoFactorCode: StringSetter;
  rememberMe: boolean;
  setRememberMe: (value: boolean) => void;
  onClose: () => void;
  onModeChange: (mode: AuthMode) => void;
  onSubmit: () => void;
  onTwoFactorSubmit: () => Promise<void> | void;
  onForgotPassword: () => void;
  googleClientId?: string;
  onGoogleSignIn?: (payload: GoogleLoginPayload) => Promise<void>;
};

export type GoogleLoginPayload = {
  authorizationCode: string;
  oauthRedirectUri: string;
};

export type AddressDraft = {
  addressType: string;
  streetAddress: string;
  streetAddress2: string;
  streetAddress3?: string;
  city: string;
  state: string;
  postalCode: string;
  nameOnAddress: string;
  emailOnAddress: string;
  phoneOnAddress: string;
  country: string;
};

export type CheckoutDraft = {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  shippingAddress: AddressDraft;
  billingAddress: AddressDraft;
  sameAsShipping: boolean;
};

export type CheckoutModel = {
  draft: CheckoutDraft;
  error: string;
  onUpdateDraft: (draft: CheckoutDraft) => void;
  onSubmit: () => void;
  onBack: () => void;
};

export type StorefrontPageType =
  | "home"
  | "catalog"
  | "cart"
  | "favourites"
  | "addresses"
  | "payment-book"
  | "orders"
  | "checkout"
  | "review"
  | "payment"
  | "product";

export type CartActionState = "removing" | "updating";

export type CustomerPanelModel = {
  onClose: () => void;
  onGoToAuth: () => void;
  displayCart: CartItem[];
  displayFavourites: Product[];
  pendingCartActions: Record<string, CartActionState>;
  onRemoveCartItem: (item: CartItem) => void;
  onChangeCartQuantity: (item: CartItem, delta: number) => void;
  onRemoveFavourite: (product: Product) => void;
};

export type StorefrontViewModel = {
  domain: string;
  branding: BrandingResponse | null;
  featuresLoaded: boolean;
  hasFeature: (featureCode: string) => boolean;
  isLocalDevelopment: boolean;
  currentPage: StorefrontPageType;
  selectedProductId?: number | null;
  onSelectProduct: (productId: number) => void;
  onNavigate: (page: StorefrontPageType) => void;
  cartItemMap: Record<number, number>;
  cartVariantMap: Record<number, number>;
  pendingCartActions: Record<string, CartActionState>;
  panel: "cart" | "favourites" | null;
  favouriteIds: number[];
  cartCount: number;
  session: Session | null;
  total: number;
  sort: SortOption;
  sortOpen: boolean;
  notice: string;
  filterForm: FilterForm;
  loading: boolean;
  error: string;
  products: Product[];
  loadingMore: boolean;
  mobileFilterOpen: boolean;
  onToggleMobileFilter: () => void;
  auth: AuthModel;
  checkout: CheckoutModel;
  customerPanel: CustomerPanelModel;
  onTogglePanel: (panel: "cart" | "favourites") => void;
  onClearDomainCache: () => void;
  onSignOut: () => void;
  onOpenAuth: () => void;
  onToggleSort: () => void;
  onChooseSort: (option: SortOption) => void;
  onApplyFilters: () => void;
  onClearFilters: () => void;
  onRetry: () => void;
  onLoadMore: () => void;
  onFavourite: (product: Product) => void;
  onAdd: (
    product: Product,
    quantity?: number,
    productVariantId?: number,
  ) => void;
  onChangeQuantity: (
    product: Product,
    delta: number,
    productVariantId?: number,
  ) => void;
  onRemoveFromCart: (product: Product, productVariantId?: number) => void;
  onClearCart: () => void;
  onClearFavourites: () => void;
  themeMode: "system" | "light" | "dark";
  isDarkTheme: boolean;
  onToggleTheme: () => void;
};
