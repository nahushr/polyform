import React, { useEffect, useRef, useState } from "react";
import { ActivityIndicator, Platform, Text, View } from "react-native";

export type PayPalButtonData = {
  orderID?: string;
  fundingSource?: string;
};

type PayPalButtonOptions = {
  fundingSource?: string;
  style?: {
    layout?: "vertical" | "horizontal";
    shape?: "rect" | "pill";
    color?: "gold" | "blue" | "silver" | "white" | "black";
    label?: "paypal" | "checkout" | "buynow" | "pay";
    tagline?: boolean;
  };
  createOrder: () => Promise<string>;
  onApprove: (data: PayPalButtonData) => Promise<void>;
  onCancel?: () => void;
  onError?: (error: unknown) => void;
};

type PayPalButtonsInstance = {
  isEligible: () => boolean;
  render: (container: HTMLElement) => Promise<void>;
};

type PayPalSdk = {
  Buttons: (options: PayPalButtonOptions) => PayPalButtonsInstance;
};

type PayPalWindow = Window & {
  paypal?: PayPalSdk;
};

export type PayPalButtonsProps = {
  clientId: string;
  onCreateOrder: () => Promise<string>;
  onApprove: (data: PayPalButtonData) => Promise<void>;
  onCancel: () => void;
  onError: (error: unknown) => void;
};

const PAYPAL_SCRIPT_ID = "storefront-paypal-sdk";

const loadPayPalSdk = (clientId: string): Promise<PayPalSdk> => {
  if (Platform.OS !== "web" || typeof document === "undefined") {
    return Promise.reject(
      new Error("PayPal Checkout is available in the web storefront."),
    );
  }

  const browserWindow = window as PayPalWindow;
  if (browserWindow.paypal?.Buttons)
    return Promise.resolve(browserWindow.paypal);

  const existingScript = document.getElementById(PAYPAL_SCRIPT_ID);
  if (
    existingScript &&
    existingScript.getAttribute("data-client-id") !== clientId
  ) {
    existingScript.remove();
    delete browserWindow.paypal;
  }

  const currentScript = document.getElementById(PAYPAL_SCRIPT_ID);
  if (currentScript) {
    return new Promise<PayPalSdk>((resolve, reject) => {
      currentScript.addEventListener(
        "load",
        () => {
          if (browserWindow.paypal?.Buttons) resolve(browserWindow.paypal);
          else reject(new Error("PayPal Checkout did not load."));
        },
        { once: true },
      );
      currentScript.addEventListener(
        "error",
        () => reject(new Error("Unable to load PayPal Checkout.")),
        { once: true },
      );
    });
  }

  const script = document.createElement("script");
  script.id = PAYPAL_SCRIPT_ID;
  script.async = true;
  script.setAttribute("data-client-id", clientId);
  // enable-funding=paylater makes Pay Later available as a tab inside the popup.
  // disable-funding=card,credit hides the separate card/credit buttons from the vertical stack.
  script.src =
    "https://www.paypal.com/sdk/js?client-id=" +
    encodeURIComponent(clientId) +
    "&currency=USD&intent=capture&components=buttons&enable-funding=paylater&disable-funding=card,credit";
  document.body.appendChild(script);

  return new Promise<PayPalSdk>((resolve, reject) => {
    script.addEventListener(
      "load",
      () => {
        if (browserWindow.paypal?.Buttons) resolve(browserWindow.paypal);
        else reject(new Error("PayPal Checkout did not load."));
      },
      { once: true },
    );
    script.addEventListener(
      "error",
      () => reject(new Error("Unable to load PayPal Checkout.")),
      { once: true },
    );
  });
};

/**
 * Renders a single full-width PayPal button.
 *
 * The buyer can choose any available funding source (PayPal balance, linked
 * bank, saved card, or Pay Later / Pay in 4) inside PayPal's own popup.
 * The actual payment method used is detected server-side from the capture
 * response's `payment_source` field.
 */
export const PayPalButtons = ({
  clientId,
  onCreateOrder,
  onApprove,
  onCancel,
  onError,
}: PayPalButtonsProps): React.JSX.Element => {
  const containerRef = useRef<View>(null);
  const callbacksRef = useRef({ onCreateOrder, onApprove, onCancel, onError });
  callbacksRef.current = { onCreateOrder, onApprove, onCancel, onError };

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    if (Platform.OS !== "web") return;
    let cancelled = false;

    const renderButtons = async (): Promise<void> => {
      try {
        setLoading(true);
        setLoadError("");
        const paypal = await loadPayPalSdk(clientId);
        if (cancelled || !containerRef.current) return;

        const el = containerRef.current as unknown as HTMLElement;
        // Force the container to block layout so the PayPal iframe fills the full width.
        el.style.width = "100%";
        el.style.display = "block";
        el.innerHTML = "";

        const instance = paypal.Buttons({
          fundingSource: "paypal",
          style: {
            layout: "vertical",
            shape: "rect",
            color: "gold",
            label: "paypal",
            tagline: false,
          },
          createOrder: () => callbacksRef.current.onCreateOrder(),
          onApprove: (data) =>
            callbacksRef.current.onApprove({
              orderID: data.orderID,
              fundingSource: data.fundingSource,
            }),
          onCancel: () => callbacksRef.current.onCancel(),
          onError: (error) => callbacksRef.current.onError(error),
        });

        if (instance.isEligible()) {
          await instance.render(el);
        }

        if (!cancelled) setLoading(false);
      } catch (error: unknown) {
        if (cancelled) return;
        setLoading(false);
        const msg =
          error instanceof Error
            ? error.message
            : "Unable to load PayPal Checkout.";
        setLoadError(msg);
        callbacksRef.current.onError(error);
      }
    };

    void renderButtons();
    return () => {
      cancelled = true;
      if (containerRef.current) {
        (containerRef.current as unknown as HTMLElement).innerHTML = "";
      }
    };
  }, [clientId]);

  if (Platform.OS !== "web") return <View />;

  return (
    <View style={{ width: "100%" }}>
      {loading ? (
        <ActivityIndicator color="#003087" style={{ marginVertical: 12 }} />
      ) : null}
      <View ref={containerRef} style={{ width: "100%" }} />
      {loadError ? (
        <Text style={{ color: "#a33a2b", fontSize: 12, marginTop: 4 }}>
          {loadError}
        </Text>
      ) : null}
    </View>
  );
};
