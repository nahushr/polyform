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

const buildProductCategoryTree = (
  paths: readonly string[],
): { categories: ProductCategoryOption[]; childrenByParent: Map<number | null, ProductCategoryOption[]> } => {
  interface PendingCategory {
    name: string;
    fullPath: string;
    parentPath: string | null;
    isEnd: boolean;
    databaseCategoryId?: number;
  }

  const pendingCategories: PendingCategory[] = [];
  const categoryByPath = new Map<string, PendingCategory>();
  const databaseIdByLeafName = new Map(
    ULTIMATE_COMPANY_PRODUCT_CATEGORY_LEAVES.map(({ categoryId, name }) => [name, categoryId]),
  );

  for (const rawPath of paths) {
    const segments = rawPath.split(">").map((segment) => segment.trim()).filter(Boolean);
    let parentPath: string | null = null;
    let fullPath = "";

    for (const segment of segments) {
      fullPath = fullPath ? `${fullPath} > ${segment}` : segment;
      let category = categoryByPath.get(fullPath);

      if (!category) {
        category = {
          name: segment,
          fullPath,
          parentPath,
          isEnd: true,
        };
        categoryByPath.set(fullPath, category);
        pendingCategories.push(category);
      }

      if (parentPath !== null) {
        const parent = categoryByPath.get(parentPath);
        if (parent) parent.isEnd = false;
      }
      parentPath = category.fullPath;
    }
  }

  // The test export includes exact database IDs for leaf nodes, but not the
  // intermediate parent records. Keep those IDs and allocate collision-free
  // local IDs only for parent nodes and path-only categories.
  const representedLeafNames = new Set(
    pendingCategories.filter((category) => category.isEnd).map((category) => category.name),
  );
  for (const leaf of ULTIMATE_COMPANY_PRODUCT_CATEGORY_LEAVES) {
    if (!representedLeafNames.has(leaf.name) && !categoryByPath.has(leaf.name)) {
      const category: PendingCategory = {
        name: leaf.name,
        fullPath: leaf.name,
        parentPath: null,
        isEnd: true,
        databaseCategoryId: leaf.categoryId,
      };
      categoryByPath.set(category.fullPath, category);
      pendingCategories.push(category);
    }
  }

  const highestDatabaseId = Math.max(
    ...ULTIMATE_COMPANY_PRODUCT_CATEGORY_LEAVES.map(({ categoryId }) => categoryId),
  );
  let nextLocalCategoryId = highestDatabaseId + 1;
  const idByPath = new Map<string, number>();
  for (const category of pendingCategories) {
    const databaseCategoryId = category.databaseCategoryId
      ?? (category.isEnd ? databaseIdByLeafName.get(category.name) : undefined);
    idByPath.set(category.fullPath, databaseCategoryId ?? nextLocalCategoryId++);
  }

  const categories: ProductCategoryOption[] = pendingCategories.map((category) => ({
    categoryId: idByPath.get(category.fullPath) ?? nextLocalCategoryId++,
    name: category.name,
    fullPath: category.fullPath,
    parentId: category.parentPath === null ? null : idByPath.get(category.parentPath) ?? null,
    isEnd: category.isEnd,
  }));
  const childrenByParent = new Map<number | null, ProductCategoryOption[]>();
  for (const category of categories) {
    const siblings = childrenByParent.get(category.parentId) ?? [];
    siblings.push(category);
    childrenByParent.set(category.parentId, siblings);
  }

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
