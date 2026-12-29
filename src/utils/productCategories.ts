import { GOOGLE_PRODUCT_TAXONOMY_PATHS } from "./googleProductTaxonomyPaths";
import { ULTIMATE_COMPANY_PRODUCT_CATEGORY_LEAVES } from "./ultimateCompanyProductCategoryLeaves";

/** Shape used by UltimateCompany's hierarchical ProductCategory records. */
export interface ProductCategoryOption {
  categoryId: number;
  name: string;
  fullPath: string;
  parentId: number | null;
  /** True when the category has no children and can be selected for a product. */
  isEnd: boolean;
}

interface PendingCategory {
  name: string;
  fullPath: string;
  parentPath: string | null;
  isEnd: boolean;
  databaseCategoryId?: number;
}

function addTaxonomySegment(
  segment: string,
  fullPath: string,
  parentPath: string | null,
  byPath: Map<string, PendingCategory>,
  pending: PendingCategory[],
): PendingCategory {
  let category = byPath.get(fullPath);
  if (!category) {
    category = { name: segment, fullPath, parentPath, isEnd: true };
    byPath.set(fullPath, category);
    pending.push(category);
  }
  const parent = parentPath === null ? undefined : byPath.get(parentPath);
  if (parent) parent.isEnd = false;
  return category;
}

function addTaxonomyPaths(paths: readonly string[], byPath: Map<string, PendingCategory>, pending: PendingCategory[]): void {
  for (const rawPath of paths) {
    const segments = rawPath.split(">").map((segment) => segment.trim()).filter(Boolean);
    let parentPath: string | null = null;
    let fullPath = "";
    for (const segment of segments) {
      fullPath = fullPath ? `${fullPath} > ${segment}` : segment;
      const category = addTaxonomySegment(segment, fullPath, parentPath, byPath, pending);
      parentPath = category.fullPath;
    }
  }
}

function addUnrepresentedLeaves(
  byPath: Map<string, PendingCategory>,
  pending: PendingCategory[],
): void {
  const representedLeafNames = new Set(pending.filter((category) => category.isEnd).map((category) => category.name));
  for (const leaf of ULTIMATE_COMPANY_PRODUCT_CATEGORY_LEAVES) {
    if (representedLeafNames.has(leaf.name) || byPath.has(leaf.name)) continue;
    const category: PendingCategory = {
      name: leaf.name,
      fullPath: leaf.name,
      parentPath: null,
      isEnd: true,
      databaseCategoryId: leaf.categoryId,
    };
    byPath.set(category.fullPath, category);
    pending.push(category);
  }
}

function buildCategoryIds(pending: readonly PendingCategory[]): Map<string, number> {
  const databaseIds = new Map(
    ULTIMATE_COMPANY_PRODUCT_CATEGORY_LEAVES.map(({ categoryId, name }) => [name, categoryId]),
  );
  const highestDatabaseId = Math.max(
    ...ULTIMATE_COMPANY_PRODUCT_CATEGORY_LEAVES.map(({ categoryId }) => categoryId),
  );
  let nextLocalId = highestDatabaseId + 1;
  const ids = new Map<string, number>();
  for (const category of pending) {
    const databaseId = category.databaseCategoryId
      ?? (category.isEnd ? databaseIds.get(category.name) : undefined);
    ids.set(category.fullPath, databaseId ?? nextLocalId++);
  }
  return ids;
}

function toCategoryOption(
  category: PendingCategory,
  ids: ReadonlyMap<string, number>,
): ProductCategoryOption {
  const categoryId = ids.get(category.fullPath) ?? 0;
  const parentId = category.parentPath === null ? null : ids.get(category.parentPath) ?? null;
  return { categoryId, name: category.name, fullPath: category.fullPath, parentId, isEnd: category.isEnd };
}

function groupCategoryChildren(
  categories: readonly ProductCategoryOption[],
): Map<number | null, ProductCategoryOption[]> {
  const childrenByParent = new Map<number | null, ProductCategoryOption[]>();
  for (const category of categories) {
    const siblings = childrenByParent.get(category.parentId) ?? [];
    siblings.push(category);
    childrenByParent.set(category.parentId, siblings);
  }
  return childrenByParent;
}

const buildProductCategoryTree = (
  paths: readonly string[],
): { categories: ProductCategoryOption[]; childrenByParent: Map<number | null, ProductCategoryOption[]> } => {
  const pendingCategories: PendingCategory[] = [];
  const categoryByPath = new Map<string, PendingCategory>();

  addTaxonomyPaths(paths, categoryByPath, pendingCategories);

  // The test export includes exact database IDs for leaf nodes, but not the
  // intermediate parent records. Keep those IDs and allocate collision-free
  // local IDs only for parent nodes and path-only categories.
  addUnrepresentedLeaves(categoryByPath, pendingCategories);
  const idByPath = buildCategoryIds(pendingCategories);
  const categories = pendingCategories.map((category) => toCategoryOption(category, idByPath));
  const childrenByParent = groupCategoryChildren(categories);
  return { categories, childrenByParent };
};

const taxonomy = buildProductCategoryTree(GOOGLE_PRODUCT_TAXONOMY_PATHS);

/** Full local hierarchical taxonomy. Matched leaf nodes use UltimateCompany database IDs. */
export const PRODUCT_CATEGORY_OPTIONS: readonly ProductCategoryOption[] = taxonomy.categories;

/** Initial root-level batch of categories; deeper levels load dynamically via getProductCategoriesByParentId. */
export const ROOT_PRODUCT_CATEGORY_OPTIONS: readonly ProductCategoryOption[] =
  taxonomy.childrenByParent.get(null) ?? [];

/** Exact leaf category ids and names exported from UltimateCompany's database test data. */
export { ULTIMATE_COMPANY_PRODUCT_CATEGORY_LEAVES };

/** Resolve immediate children for the PolyForm hierarchical category picker. */
export function getProductCategoriesByParentId(
  parentId: number | null,
): Promise<ProductCategoryOption[]> {
  return Promise.resolve([...(taxonomy.childrenByParent.get(parentId) ?? [])]);
}

/** Look up a local category by id, useful for editing and displaying saved paths. */
export function getProductCategoryById(
  categoryId: number,
  categories: readonly ProductCategoryOption[] = PRODUCT_CATEGORY_OPTIONS,
): ProductCategoryOption | undefined {
  return categories.find((category) => category.categoryId === categoryId);
}

/** Find the best local leaf category matching a path or display name. */
export function findProductCategory(
  query: string,
  categories: readonly ProductCategoryOption[] = PRODUCT_CATEGORY_OPTIONS,
): ProductCategoryOption | undefined {
  const normalized = query.trim().toLocaleLowerCase();
  return categories.find((category) => category.fullPath.toLocaleLowerCase() === normalized)
    ?? categories.find((category) => category.name.toLocaleLowerCase() === normalized && category.isEnd);
}
