import type React from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { StorefrontPressable as Pressable } from "../common/StorefrontPressable";
import { ProductCardVisual } from "@simplishelf/opscards/storefront";
import type { CartActionState, Product } from "../../types/storefront.types";
import type { StorefrontStyles } from "../../styles/common.styles";

type CatalogContentProps = {
  styles: StorefrontStyles;
  loading: boolean;
  error: string;
  products: Product[];
  total: number;
  loadingMore: boolean;
  favouriteIds: number[];
  cartItemMap: Record<number, number>;
  cartVariantMap: Record<number, number>;
  pendingCartActions: Record<string, CartActionState>;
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
  onSelect?: (product: Product) => void;
};

export const CatalogContent = ({
  styles,
  loading,
  error,
  products,
  total,
  loadingMore,
  favouriteIds,
  cartItemMap,
  cartVariantMap,
  pendingCartActions,
  onRetry,
  onLoadMore,
  onFavourite,
  onAdd,
  onChangeQuantity,
  onRemoveFromCart,
  onSelect,
}: CatalogContentProps): React.JSX.Element => {
  if (loading) {
    return (
      <View style={styles.centerState}>
        <ActivityIndicator size="large" color="#127c78" />
        <Text style={styles.stateText}>Loading catalog…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerState}>
        <Text style={styles.errorTitle}>Catalog unavailable</Text>
        <Text style={styles.stateText}>{error}</Text>
        <Pressable style={styles.retryButton} onPress={onRetry}>
          <Text style={styles.retryText}>Try again</Text>
        </Pressable>
      </View>
    );
  }

  if (products.length === 0) {
    return (
      <View style={styles.centerState}>
        <Text style={styles.errorTitle}>No products found</Text>
        <Text style={styles.stateText}>
          Try removing a filter or searching for another product.
        </Text>
      </View>
    );
  }

  const canLoadMore = products.length < total;

  return (
    <>
      <View style={styles.productGrid}>
        {products.map((product) => (
          <ProductCardVisual
            key={product.productId}
            styles={styles}
            PressableComponent={Pressable}
            product={product}
            favourite={favouriteIds.includes(product.productId)}
            cartQuantity={cartItemMap[product.productId] || 0}
            cartVariantQuantities={cartVariantMap}
            pendingCartActions={pendingCartActions}
            onFavourite={() => onFavourite(product)}
            onAdd={(quantity, productVariantId) =>
              onAdd(product, quantity, productVariantId)
            }
            onChangeQuantity={(delta, productVariantId) =>
              onChangeQuantity(product, delta, productVariantId)
            }
            onRemoveFromCart={(productVariantId) =>
              onRemoveFromCart(product, productVariantId)
            }
            onSelect={() => onSelect?.(product)}
          />
        ))}
      </View>

      <View style={styles.paginationArea}>
        <View style={styles.paginationProgressWrap}>
          <Text style={styles.paginationCountText}>
            Showing {products.length} of {total}{" "}
            {total === 1 ? "product" : "products"}
          </Text>
          <View style={styles.progressBarBackground}>
            <View
              style={[
                styles.progressBarFill,
                {
                  width: `${
                    total > 0
                      ? Math.min(
                          100,
                          Math.max(
                            8,
                            Math.round((products.length / total) * 100),
                          ),
                        )
                      : 100
                  }%`,
                },
              ]}
            />
          </View>
        </View>

        {canLoadMore ? (
          <Pressable
            style={styles.loadMore}
            onPress={onLoadMore}
            disabled={loadingMore}
          >
            {loadingMore ? (
              <ActivityIndicator color="#ffffff" size="small" />
            ) : (
              <Text style={styles.loadMoreText}>Show more products</Text>
            )}
          </Pressable>
        ) : (
          <View style={styles.allLoadedBadge}>
            <Text style={styles.allLoadedText}>
              ✓ You've viewed all {total} {total === 1 ? "product" : "products"}
            </Text>
          </View>
        )}
      </View>
    </>
  );
};
