import React, { forwardRef } from "react";
import styles from "./PaymentWalletButtons.module.scss";

export interface PaymentWalletButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  onPress?: () => void;
  fullWidth?: boolean;
  size?: "small" | "medium" | "large";
}

/**
 * Official Apple Pay Button
 * Conforms to Apple Human Interface Guidelines: black background with official white Apple logo & Pay mark.
 */
export const ApplePayButton = forwardRef<HTMLButtonElement, PaymentWalletButtonProps>(
  ({ className = "", fullWidth = false, size = "medium", onPress, onClick, disabled, ...rest }, ref) => {
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled) return;
      onPress?.();
      onClick?.(e);
    };

    const appleIconSize = (() => {
    if (size === "small") {
        return 15;
    }
    else if (size === "large") {
            return 21;
        }
        else {
            return 18;
        }
})();
    const textSize = (() => {
    if (size === "small") {
        return "16px";
    }
    else if (size === "large") {
            return "21px";
        }
        else {
            return "18px";
        }
})();

    return (
      <button
        ref={ref}
        type="button"
        aria-label="Pay with Apple Pay"
        className={`${styles.walletBtn} ${styles.applePay} ${fullWidth ? styles.fullWidth : ""} ${styles[size]} ${className}`.trim()}
        onClick={handleClick}
        disabled={disabled}
        {...rest}
      >
        <svg
          aria-hidden="true"
          focusable="false"
          width={appleIconSize}
          height={appleIconSize + 4}
          viewBox="0 0 170 170"
          fill="#ffffff"
          xmlns="http://www.w3.org/2000/svg"
          style={{ display: "block" }}
        >
          <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.04-7.58-7.77-11.65-14.2-5.87-9.35-10.4-19.64-13.6-30.86-3.19-11.22-4.79-22.1-4.79-32.64 0-14.46 3.63-26.65 10.9-36.57 7.27-9.92 16.63-14.99 28.08-15.22 4.46 0 9.4 1.13 14.82 3.4 5.42 2.26 9.3 3.46 11.64 3.6 2.01-.2 5.86-1.4 11.55-3.6 5.69-2.2 10.5-3.23 14.43-3.09 10.9.46 19.8 4.67 26.7 12.63-9.57 5.79-14.24 13.9-14.01 24.34.23 8.16 3.29 14.88 9.17 20.16 5.88 5.28 12.78 8.16 20.7 8.64-.89 3.03-1.95 6.08-3.18 9.16-1.23 3.07-2.61 6.27-4.14 9.58zM119.22 33.15c0-6.9 2.5-13.43 7.5-19.59 5-6.16 11.19-10.37 18.57-12.63.1 1.05.15 2.11.15 3.17 0 6.96-2.58 13.56-7.74 19.8-5.16 6.24-11.39 10.48-18.69 12.73-.1-1.15-.15-2.31-.15-3.48z" />
        </svg>
        <span
          style={{
            color: "#ffffff",
            fontSize: textSize,
            fontWeight: 600,
            letterSpacing: "-0.4px",
            lineHeight: 1,
            marginLeft: 2,
          }}
        >
          Pay
        </span>
      </button>
    );
  }
);
ApplePayButton.displayName = "ApplePayButton";

/**
 * Official Google Pay Button
 * Features standard Google 4-color "G" emblem followed by "Pay" in white.
 */
export const GooglePayButton = forwardRef<HTMLButtonElement, PaymentWalletButtonProps>(
  ({ className = "", fullWidth = false, size = "medium", onPress, onClick, disabled, ...rest }, ref) => {
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled) return;
      onPress?.();
      onClick?.(e);
    };

    const iconSize = (() => {
    if (size === "small") {
        return 17;
    }
    else if (size === "large") {
            return 23;
        }
        else {
            return 20;
        }
})();

    return (
      <button
        ref={ref}
        type="button"
        aria-label="Pay with Google Pay"
        className={`${styles.walletBtn} ${styles.googlePay} ${fullWidth ? styles.fullWidth : ""} ${styles[size]} ${className}`.trim()}
        onClick={handleClick}
        disabled={disabled}
        {...rest}
      >
        <svg
          aria-hidden="true"
          focusable="false"
          width={iconSize}
          height={iconSize}
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          style={{ display: "block" }}
        >
          <path
            d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
            fill="#4285F4"
          />
          <path
            d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.34 24 12 24z"
            fill="#34A853"
          />
          <path
            d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 10.04 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
            fill="#FBBC05"
          />
          <path
            d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.34 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
            fill="#EA4335"
          />
        </svg>
        <span
          style={{
            color: "#ffffff",
            fontSize: (() => {
    if (size === "small") {
        return "15px";
    }
    else if (size === "large") {
            return "19px";
        }
        else {
            return "17px";
        }
})(),
            fontWeight: 600,
            letterSpacing: "-0.3px",
            lineHeight: 1,
            marginLeft: 3,
          }}
        >
          Pay
        </span>
      </button>
    );
  }
);
GooglePayButton.displayName = "GooglePayButton";

/**
 * Official PayPal Button
 * Features the signature golden yellow background with double-P monogram and PayPal wordmark.
 */
export const PayPalButton = forwardRef<HTMLButtonElement, PaymentWalletButtonProps>(
  ({ className = "", fullWidth = false, size = "medium", onPress, onClick, disabled, ...rest }, ref) => {
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled) return;
      onPress?.();
      onClick?.(e);
    };

    return (
      <button
        ref={ref}
        type="button"
        aria-label="Pay with PayPal"
        className={`${styles.walletBtn} ${styles.paypal} ${fullWidth ? styles.fullWidth : ""} ${styles[size]} ${className}`.trim()}
        onClick={handleClick}
        disabled={disabled}
        {...rest}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <svg
            aria-hidden="true"
            focusable="false"
            width={(() => {
    if (size === "small") {
        return "18";
    }
    else if (size === "large") {
            return "24";
        }
        else {
            return "21";
        }
})()}
            height={(() => {
    if (size === "small") {
        return "20";
    }
    else if (size === "large") {
            return "27";
        }
        else {
            return "23";
        }
})()}
            viewBox="0 0 24 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ display: "block" }}
          >
            <path
              d="M19.4 6.7C19.1 4.5 17.6 3.1 15 2.8c-.8-.1-1.7-.1-2.5-.1H5.4c-.7 0-1.3.5-1.4 1.2L1 22.3c-.1.5.3 1 .8 1h4.6l1.2-7.4c.1-.7.7-1.2 1.4-1.2h2.2c4.4 0 7.8-1.8 8.8-6.9.1-.4.2-.8.2-1.1z"
              fill="#003087"
            />
            <path
              d="M22.8 9.2c-.4 2.8-1.8 4.7-4.3 5.7-.8.3-1.7.5-2.6.5h-3.3c-.6 0-1.1.4-1.2 1l-1.3 8c-.1.4.2.8.6.8h3.8c.6 0 1.1-.4 1.2-1l1-6.2c.1-.6.6-1 1.2-1h1.2c3.7 0 6.6-1.5 7.4-5.8.3-1.5.1-2.8-.7-3.8-.7-.9-1.8-1.5-3.3-1.7.5 1.1.5 2.3 0 3.5z"
              fill="#0079C1"
            />
            <path
              d="M18.5 9.7c-.1.4-.2.8-.4 1.2-1 5.1-4.4 6.9-8.8 6.9h-2.2c-.7 0-1.3.5-1.4 1.2l-1.2 7.4h4.6c.6 0 1.1-.4 1.2-1l1.3-8c.1-.6.6-1 1.2-1h3.3c.9 0 1.8-.2 2.6-.5 2.5-1 3.9-2.9 4.3-5.7.1-.5.1-1 0-1.5-.9.4-2.4.7-4.5.7z"
              fill="#002060"
              opacity="0.3"
            />
          </svg>
          <span
            style={{
              fontSize: (() => {
    if (size === "small") {
        return "16px";
    }
    else if (size === "large") {
            return "20px";
        }
        else {
            return "18px";
        }
})(),
              fontStyle: "italic",
              fontWeight: 800,
              letterSpacing: "-0.5px",
              lineHeight: 1,
            }}
          >
            <span style={{ color: "#003087" }}>Pay</span>
            <span style={{ color: "#0079C1" }}>Pal</span>
          </span>
        </div>
      </button>
    );
  }
);
PayPalButton.displayName = "PayPalButton";

/**
 * Official Klarna Button
 * Features Klarna's signature pastel pink badge with official "Klarna." wordmark.
 */
export const KlarnaButton = forwardRef<HTMLButtonElement, PaymentWalletButtonProps>(
  ({ className = "", fullWidth = false, size = "medium", onPress, onClick, disabled, ...rest }, ref) => {
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled) return;
      onPress?.();
      onClick?.(e);
    };

    return (
      <button
        ref={ref}
        type="button"
        aria-label="Pay with Klarna"
        className={`${styles.walletBtn} ${styles.klarna} ${fullWidth ? styles.fullWidth : ""} ${styles[size]} ${className}`.trim()}
        onClick={handleClick}
        disabled={disabled}
        {...rest}
      >
        <span
          style={{
            color: "#0A0B0D",
            fontSize: (() => {
    if (size === "small") {
        return "16px";
    }
    else if (size === "large") {
            return "21px";
        }
        else {
            return "18px";
        }
})(),
            fontWeight: 800,
            letterSpacing: "-0.4px",
            lineHeight: 1,
            fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          }}
        >
          Klarna<span style={{ fontSize: "20px" }}>.</span>
        </span>
      </button>
    );
  }
);
KlarnaButton.displayName = "KlarnaButton";

/**
 * Official Razorpay Button
 * Features Razorpay's dark navy background with signature angled lightning bolt "R" logo and wordmark.
 */
export const RazorpayButton = forwardRef<HTMLButtonElement, PaymentWalletButtonProps>(
  ({ className = "", fullWidth = false, size = "medium", onPress, onClick, disabled, ...rest }, ref) => {
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled) return;
      onPress?.();
      onClick?.(e);
    };

    return (
      <button
        ref={ref}
        type="button"
        aria-label="Pay with Razorpay"
        className={`${styles.walletBtn} ${styles.razorpay} ${fullWidth ? styles.fullWidth : ""} ${styles[size]} ${className}`.trim()}
        onClick={handleClick}
        disabled={disabled}
        {...rest}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <svg
            aria-hidden="true"
            focusable="false"
            width={(() => {
    if (size === "small") {
        return "14";
    }
    else if (size === "large") {
            return "18";
        }
        else {
            return "16";
        }
})()}
            height={(() => {
    if (size === "small") {
        return "18";
    }
    else if (size === "large") {
            return "22";
        }
        else {
            return "20";
        }
})()}
            viewBox="0 0 24 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ display: "block" }}
          >
            <path
              d="M14.5 2L3 16h10l-2.5 10 13-14H13.5L16 2h-1.5z"
              fill="#3395FF"
            />
          </svg>
          <span
            style={{
              color: "#ffffff",
              fontSize: (() => {
    if (size === "small") {
        return "14px";
    }
    else if (size === "large") {
            return "18px";
        }
        else {
            return "16px";
        }
})(),
              fontWeight: 700,
              letterSpacing: "-0.3px",
              lineHeight: 1,
            }}
          >
            Razorpay
          </span>
        </div>
      </button>
    );
  }
);
RazorpayButton.displayName = "RazorpayButton";

/**
 * PaymentWalletGroup container component
 */
export interface PaymentWalletGroupProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const PaymentWalletGroup: React.FC<PaymentWalletGroupProps> = ({
  children,
  className = "",
  style,
}) => (
  <div className={`${styles.walletGroup} ${className}`.trim()} style={style}>
    {children}
  </div>
);
