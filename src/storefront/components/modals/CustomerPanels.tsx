import type React from "react";
import {
  ActivityIndicator,
  Image,
  Modal,
  ScrollView,
  Text,
  View,
} from "react-native";
import { StorefrontCard } from "@simplishelf/opscards/storefront";
import { StorefrontPressable as Pressable } from "../common/StorefrontPressable";
import type {
  CartItem,
  CustomerPanelModel,
  Product,
} from "../../types/storefront.types";
import type { StorefrontStyles } from "../../styles/common.styles";
import {
  asNumber,
  discountedPrice,
  formatMoney,
  safeRemoteUrl,
} from "../../api/storefrontApi";
import { cartLineKey, getCartLineVariantMeta } from "../../utils/cart";

const LineItemImage = ({
  styles,
  url,
}: {
  styles: StorefrontStyles;
  url?: string;
}): React.JSX.Element => {
  const imageUrl = safeRemoteUrl(url);
  return imageUrl ? (
    <Image
      source={{ uri: imageUrl }}
      style={styles.lineImage}
      resizeMode="contain"
    />
  ) : (
    <View style={styles.lineImage} />
  );
};

const CartPanel = ({
  styles,
  items,
  pendingCartActions,
  onRemove,
  onChangeQuantity,
}: {
  styles: StorefrontStyles;
  items: CartItem[];
  pendingCartActions: CustomerPanelModel["pendingCartActions"];
  onRemove: (item: CartItem) => void;
  onChangeQuantity: (item: CartItem, delta: number) => void;
}): React.JSX.Element => {
  const pendingActions = Object.entries(pendingCartActions);
  const actionStatus = pendingActions.length > 0 && (
    <View
      style={{
        position: "absolute",
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        zIndex: 10,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(23,35,34,0.34)",
      }}
    >
      <View
        style={{
          alignItems: "center",
          justifyContent: "center",
          minWidth: 220,
          maxWidth: "90%",
          paddingHorizontal: 22,
          paddingVertical: 22,
          borderRadius: 14,
          borderWidth: 1,
          borderColor: "#d9e6e2",
          backgroundColor: "#ffffff",
        }}
      >
        <ActivityIndicator size="large" color="#127c78" />
        <Text
          style={{
            marginTop: 12,
            color: "#172322",
            fontSize: 13,
            fontWeight: "800",
            textAlign: "center",
          }}
        >
          {pendingActions.some(([, action]) => action === "removing")
            ? "Removing product from cart..."
            : "Updating product quantity..."}
        </Text>
      </View>
    </View>
  );

  if (items.length === 0) {
    return (
      <>
        {actionStatus}
        <View style={styles.panelEmpty}>
          <Text style={styles.panelEmptyTitle}>Your cart is empty</Text>
          <Text style={styles.panelEmptyText}>
            Add products from the catalog and they will appear here.
          </Text>
        </View>
      </>
    );
  }

  const currency = items[0]?.product.currency;
  const subtotal = items.reduce((sum, item) => {
    const unitPrice =
      discountedPrice(item.product) ?? asNumber(item.product.price) ?? 0;
    return sum + unitPrice * item.quantity;
  }, 0);

  return (
    <>
      {actionStatus}
      <ScrollView style={{ maxHeight: 380 }}>
        {items.map((item) => {
          const lineKey = cartLineKey(
            item.product.productId,
            item.productVariantId,
          );
          const pendingAction = pendingCartActions[lineKey];
          const unitPrice =
            discountedPrice(item.product) ?? asNumber(item.product.price);
          const lineTotal =
            unitPrice !== null ? unitPrice * item.quantity : null;
          const image =
            safeRemoteUrl(item.product.mainImageUrl) ??
            safeRemoteUrl(item.product.imageUrls?.[0]);

          return (
            <View key={lineKey} style={styles.lineItem}>
              <LineItemImage styles={styles} url={image ?? undefined} />
              <View style={styles.lineDetails}>
                <Text style={styles.lineTitle} numberOfLines={2}>
                  {item.product.title || `Product #${item.product.productId}`}
                </Text>
                {getCartLineVariantMeta(item).length > 0 && (
                  <Text style={styles.lineVariant} numberOfLines={1}>
                    {getCartLineVariantMeta(item).join(" · ")}
                  </Text>
                )}
                <Text style={styles.linePrice}>
                  {formatMoney(lineTotal, item.product.currency)}
                </Text>
                <View style={styles.lineQuantityRow}>
                  <Pressable
                    iconButton
                    style={[
                      styles.quantityButton,
                      pendingAction && { opacity: 0.4 },
                    ]}
                    disabled={Boolean(pendingAction)}
                    onPress={() => {
                      if (!pendingAction) onChangeQuantity(item, -1);
                    }}
                    accessibilityLabel={
                      pendingAction
                        ? "Updating product quantity"
                        : "Decrease quantity"
                    }
                  >
                    <Text style={styles.quantityButtonText}>-</Text>
                  </Pressable>
                  <Text style={styles.quantityText}>{item.quantity}</Text>
                  <Pressable
                    iconButton
                    style={[
                      styles.quantityButton,
                      pendingAction && { opacity: 0.4 },
                    ]}
                    disabled={Boolean(pendingAction)}
                    onPress={() => {
                      if (!pendingAction) onChangeQuantity(item, 1);
                    }}
                    accessibilityLabel={
                      pendingAction
                        ? "Updating product quantity"
                        : "Increase quantity"
                    }
                  >
                    <Text style={styles.quantityButtonText}>+</Text>
                  </Pressable>
                  <Pressable
                    style={pendingAction && { opacity: 0.4 }}
                    disabled={Boolean(pendingAction)}
                    onPress={() => {
                      if (!pendingAction) onRemove(item);
                    }}
                    accessibilityLabel={
                      pendingAction ? "Updating cart" : "Remove item"
                    }
                  >
                    <Text style={styles.removeText}>Remove</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          );
        })}
      </ScrollView>

      <View style={styles.cartSummary}>
        <View style={styles.cartSummaryRow}>
          <Text style={styles.cartSummaryLabel}>Subtotal</Text>
          <Text style={styles.cartSummaryValue}>
            {formatMoney(subtotal, currency)}
          </Text>
        </View>
        <View style={styles.cartSummaryRow}>
          <Text style={styles.cartTotalLabel}>Total</Text>
          <Text style={styles.cartTotalValue}>
            {formatMoney(subtotal, currency)}
          </Text>
        </View>
      </View>
    </>
  );
};

const FavouritesPanel = ({
  styles,
  products,
  onRemove,
}: {
  styles: StorefrontStyles;
  products: Product[];
  onRemove: (product: Product) => void;
}): React.JSX.Element => {
  if (products.length === 0) {
    return (
      <View style={styles.panelEmpty}>
        <Text style={styles.panelEmptyTitle}>No favourites saved</Text>
        <Text style={styles.panelEmptyText}>
          Tap the heart on any product to keep track of items you love.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ maxHeight: 380 }}>
      {products.map((product) => {
        const price = asNumber(product.price);
        const salePrice = discountedPrice(product);
        const image =
          safeRemoteUrl(product.mainImageUrl) ??
          safeRemoteUrl(product.imageUrls?.[0]);

        return (
          <View key={product.productId} style={styles.lineItem}>
            <LineItemImage styles={styles} url={image ?? undefined} />
            <View style={styles.lineDetails}>
              <Text style={styles.lineTitle} numberOfLines={2}>
                {product.title || `Product #${product.productId}`}
              </Text>
              <Text style={styles.linePrice}>
                {formatMoney(salePrice ?? price, product.currency)}
              </Text>
              <Pressable
                onPress={() => onRemove(product)}
                accessibilityLabel="Remove from favourites"
              >
                <Text style={styles.removeText}>Remove</Text>
              </Pressable>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
};

type CustomerPanelsProps = {
  styles: StorefrontStyles;
  panel: "cart" | "favourites" | null;
  model: CustomerPanelModel;
};

export const CustomerPanels = ({
  styles,
  panel,
  model,
}: CustomerPanelsProps): React.JSX.Element => {
  const isCart = panel === "cart";
  const title = isCart ? "Shopping Cart" : "Saved Favourites";

  return (
    <Modal
      visible={panel !== null}
      transparent
      animationType="fade"
      onRequestClose={model.onClose}
    >
      <View style={styles.modalBackdrop}>
        <StorefrontCard style={styles.panelCard}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{title}</Text>
            <Pressable
              iconButton
              onPress={model.onClose}
              accessibilityLabel="Close panel"
            >
              <Text style={styles.modalClose}>✕</Text>
            </Pressable>
          </View>

          {isCart ? (
            <CartPanel
              styles={styles}
              items={model.displayCart}
              pendingCartActions={model.pendingCartActions}
              onRemove={model.onRemoveCartItem}
              onChangeQuantity={model.onChangeCartQuantity}
            />
          ) : (
            <FavouritesPanel
              styles={styles}
              products={model.displayFavourites}
              onRemove={model.onRemoveFavourite}
            />
          )}
        </StorefrontCard>
      </View>
    </Modal>
  );
};
