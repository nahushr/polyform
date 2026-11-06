import type {
  CartItem,
  Product,
  ProductVariant,
} from "../types/storefront.types";

/** Stable key used by guest storage and optimistic cart updates. */
export const cartLineKey = (
  productId: number,
  productVariantId?: number,
): string =>
  productVariantId == null
    ? String(productId)
    : `${productId}:${productVariantId}`;

export const parseCartLineKey = (
  key: string,
): { productId: number; productVariantId?: number } | null => {
  const [productIdValue, variantIdValue] = key.split(":");
  const productId = Number(productIdValue);
  if (!Number.isFinite(productId) || productId <= 0) return null;
  const productVariantId =
    variantIdValue == null ? undefined : Number(variantIdValue);
  if (
    productVariantId != null &&
    (!Number.isFinite(productVariantId) || productVariantId <= 0)
  ) {
    return null;
  }
  return { productId, productVariantId };
};

/**
 * Returns a variant's designated main image, regardless of the key casing used
 * by the API. The fallback keeps older records with no explicit main image
 * renderable without changing the selected variant.
 */
export const getVariantMainImageUrl = (
  variant?: ProductVariant,
): string | undefined => {
  const entries = Object.entries(variant?.images ?? {});
  const mainImage = entries.find(
    ([key, url]) => key.trim().toLowerCase() === "main" && Boolean(url?.trim()),
  )?.[1];
  if (mainImage?.trim()) return mainImage.trim();
  return entries.find(([, url]) => Boolean(url?.trim()))?.[1]?.trim();
};

/**
 * Projects a selected variant onto the product shape used by existing cart,
 * checkout, tax, and review screens. The original variant remains on CartItem
 * so the line can still be persisted and edited independently.
 */
export const productWithVariant = (
  product: Product,
  variant?: ProductVariant,
): Product => {
  if (!variant) return product;
  const variantImage = getVariantMainImageUrl(variant);
  return {
    ...product,
    sizeLabel: variant.sizeLabel ?? product.sizeLabel,
    descriptionHtml: variant.descriptionHtml || product.descriptionHtml,
    color: variant.color ?? product.color,
    colorLabel: variant.colorLabel ?? product.colorLabel,
    condition: variant.condition ?? product.condition,
    countryOfManufacture:
      variant.countryOfManufacture ?? product.countryOfManufacture,
    model: variant.model ?? product.model,
    upc: variant.upc ?? product.upc,
    sku: variant.sku ?? product.sku,
    modificationHtml: variant.modificationHtml ?? product.modificationHtml,
    price: variant.price ?? product.price,
    currency: variant.currency ?? product.currency,
    discount: variant.discount ?? product.discount,
    isDiscountPercent: variant.isDiscountPercent ?? product.isDiscountPercent,
    length: variant.length ?? product.length,
    breadth: variant.breadth ?? product.breadth,
    height: variant.height ?? product.height,
    weightKgs: variant.weightKgs ?? product.weightKgs,
    availableQuantity: variant.availableQuantity ?? product.availableQuantity,
    mainImageUrl: variantImage || product.mainImageUrl,
  };
};

/** Returns the variants that can be selected or purchased for a product. */
export const getActiveProductVariants = (product?: Product): ProductVariant[] =>
  (product?.variants ?? [])
    .filter((variant) => variant.isDeleted !== true)
    .sort(
      (left, right) =>
        Number(right.productVariantId) - Number(left.productVariantId),
    );

/** Variant metadata is customer-facing only when there is a real choice. */
export const productHasMultipleVariants = (product?: Product): boolean =>
  getActiveProductVariants(product).length > 1;

export const cartItemMatches = (
  item: CartItem,
  productId: number,
  productVariantId?: number | null,
): boolean => {
  const itemVariantId = item.productVariantId ?? item.variant?.productVariantId;
  const requestedVariantId = productVariantId ?? undefined;
  return (
    item.product.productId === productId &&
    (itemVariantId == null || requestedVariantId == null
      ? itemVariantId == null && requestedVariantId == null
      : Number(itemVariantId) === Number(requestedVariantId))
  );
};

export const getCartLineVariantMeta = (item: CartItem): string[] => {
  const size = productHasMultipleVariants(item.product)
    ? item.variant?.sizeLabel?.trim() || item.product.sizeLabel?.trim()
    : "";
  const sku =
    item.variant?.sku?.trim() ||
    item.product.sku?.trim() ||
    item.variant?.model?.trim() ||
    item.product.model?.trim();

  return [size ? `Size: ${size}` : "", sku ? `SKU: ${sku}` : ""].filter(
    (value): value is string => Boolean(value),
  );
};
