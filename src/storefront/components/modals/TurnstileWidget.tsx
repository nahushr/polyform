import { useEffect, useRef } from "react";
import { Platform, View } from "react-native";
import type { StorefrontStyles } from "../../styles/common.styles";

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      size: "invisible";
      callback?: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
    },
  ) => string;
  remove?: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SCRIPT_ID = "storefront-cloudflare-turnstile-script";

const loadTurnstile = (): Promise<TurnstileApi> =>
  new Promise((resolve, reject) => {
    if (window.turnstile) {
      resolve(window.turnstile);
      return;
    }
    const existing = document.getElementById(SCRIPT_ID);
    if (existing) {
      existing.addEventListener("load", () => {
        if (window.turnstile) resolve(window.turnstile);
        else reject(new Error("Turnstile did not initialize."));
      });
      existing.addEventListener("error", () =>
        reject(new Error("Turnstile failed to load.")),
      );
      return;
    }
    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.src =
      "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.onload = () => {
      if (window.turnstile) resolve(window.turnstile);
      else reject(new Error("Turnstile did not initialize."));
    };
    script.onerror = () => reject(new Error("Turnstile failed to load."));
    document.head.appendChild(script);
  });

type TurnstileWidgetProps = {
  styles: StorefrontStyles;
  onToken: (token: string) => void;
};

/** Invisible Turnstile host; native clients render an empty host until a native provider is added. */
export const TurnstileWidget = ({
  styles,
  onToken,
}: TurnstileWidgetProps): React.JSX.Element => {
  const widgetId = useRef<string | null>(null);
  const siteKey =
    typeof process === "undefined"
      ? ""
      : (process.env.EXPO_PUBLIC_TURNSTILE_SITE_KEY ?? "").trim();

  useEffect(() => {
    if (Platform.OS !== "web" || !siteKey) return;
    const host = document.getElementById("storefront-turnstile-widget");
    if (!host) return;
    let cancelled = false;
    void loadTurnstile()
      .then((turnstile) => {
        if (cancelled) return;
        widgetId.current = turnstile.render(host, {
          sitekey: siteKey,
          size: "invisible",
          callback: onToken,
          "expired-callback": () => onToken(""),
          "error-callback": () => onToken(""),
        });
      })
      .catch(() => onToken(""));
    return () => {
      cancelled = true;
      if (widgetId.current && window.turnstile?.remove) {
        window.turnstile.remove(widgetId.current);
      }
      widgetId.current = null;
    };
  }, [onToken, siteKey]);

  return (
    <View
      nativeID="storefront-turnstile-widget"
      style={styles.turnstileContainer}
    />
  );
};

export default TurnstileWidget;
