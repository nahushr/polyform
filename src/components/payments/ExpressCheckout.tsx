import { useEffect, useId, useState, type CSSProperties, type ReactNode } from "react";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";

import styles from "./ExpressCheckout.module.scss";

export type ExpressCheckoutMethodId = number | string;

export interface ExpressCheckoutBillingAddress {
  name?: string | null;
  company?: string | null;
  line1?: string | null;
  line2?: string | null;
  city?: string | null;
  region?: string | null;
  postalCode?: string | null;
  country?: string | null;
}

/** Card metadata used to present a saved payment method. Sensitive card data is intentionally omitted. */
export interface ExpressCheckoutSavedPaymentMethod {
  id?: ExpressCheckoutMethodId;
  savedPaymentMethodId?: ExpressCheckoutMethodId;
  accessibilityLabel?: string;
  cardBrand?: string | null;
  brandLabel?: string | null;
  logo?: ReactNode;
  last4?: string | null;
  expiryMonth?: number | string | null;
  expiryYear?: number | string | null;
  cardholderName?: string | null;
  nickname?: string | null;
  isDefault?: boolean | null;
  billingAddress?: ExpressCheckoutBillingAddress | null;
}

export interface ExpressCheckoutLabels {
  /** Accessible name for the saved and new payment method radio group. */
  groupAriaLabel?: string;
  /** Accessible name for the saved-method list. */
  savedPaymentMethodsAriaLabel?: string;
  /** Optional user-provided label shown beside a default method. */
  defaultBadge?: ReactNode;
  /** Optional user-provided cardholder fallback. Empty by default. */
  cardholderFallback?: ReactNode;
  /** Optional prefix shown with an expiry value. */
  expiresLabel?: ReactNode;
  /** Label for the expandable billing address row. */
  billingAddressLabel?: ReactNode;
  /** Brand display names keyed by the saved method's cardBrand value. */
  brandNames?: Record<string, string>;
}

export interface ExpressCheckoutProps {
  /** Omit checkout markup without unmounting the parent form. */
  visible?: boolean;
  /** Wrap the content in the package's standard payment surface. */
  showCard?: boolean;
  /** Optional header supplied by the consuming application. */
  heading?: ReactNode;
  /** Optional supporting content supplied by the consuming application. */
  description?: ReactNode;
  /** Optional label above the saved methods. */
  savedPaymentMethodsLabel?: ReactNode;
  /** Saved payment method data supplied by the consuming application. */
  savedPaymentMethods?: readonly ExpressCheckoutSavedPaymentMethod[];
  /** Optional copy and accessibility labels. No English copy is supplied by default. */
  savedPaymentMethodLabels?: Partial<ExpressCheckoutLabels>;
  /** Controlled selected saved method ID; `null` selects the new-method slot. */
  selectedSavedPaymentMethodId?: ExpressCheckoutMethodId | null;
  /** Initial selection when the component is uncontrolled. */
  defaultSavedPaymentMethodId?: ExpressCheckoutMethodId;
  /** Called after a saved method is selected. */
  onSelectSavedPaymentMethod?: (method: ExpressCheckoutSavedPaymentMethod) => void;
  /** Called after a saved method or the new-method slot is selected. */
  onPaymentMethodChange?: (method: ExpressCheckoutSavedPaymentMethod | null) => void;
  /** Replaces the built-in saved-method contents with application-owned markup. */
  renderSavedPaymentMethod?: (
    method: ExpressCheckoutSavedPaymentMethod,
    selected: boolean,
  ) => ReactNode;
  /** Application-owned new payment method label and content. */
  newPaymentMethodLabel?: ReactNode;
  newPaymentMethodContent?: ReactNode;
  /** Additional user-owned payment choices, provider buttons, or explanatory content. */
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  testId?: string;
}

const getMethodId = (method: ExpressCheckoutSavedPaymentMethod): ExpressCheckoutMethodId => (
  method.savedPaymentMethodId ?? method.id ?? `${method.cardBrand ?? "method"}-${method.last4 ?? "unknown"}`
);

const getExpiry = (method: ExpressCheckoutSavedPaymentMethod): string => [
  method.expiryMonth ? String(method.expiryMonth).padStart(2, "0") : undefined,
  method.expiryYear ? String(method.expiryYear).slice(-2) : undefined,
].filter(Boolean).join("/");

function CardBrandLogo({ brand }: Readonly<{ brand?: string | null }>): JSX.Element | null {
  if (!brand) return null;
  const key = brand.toUpperCase().replace(/[^A-Z]/g, "");

  switch (key) {
    case "VISA":
      return (
        <svg className={styles.brandLogo} viewBox="0 0 48 30" width="44" height="28" aria-hidden="true">
          <rect width="48" height="30" rx="5" fill="#1a1f71" />
          <text x="24" y="20" textAnchor="middle" fill="#ffffff" fontFamily="Arial, Helvetica, sans-serif" fontSize="12" fontWeight="900" fontStyle="italic" letterSpacing="0.5">VISA</text>
        </svg>
      );
    case "MASTERCARD":
      return (
        <svg className={styles.brandLogo} viewBox="0 0 48 30" width="44" height="28" aria-hidden="true">
          <rect width="48" height="30" rx="5" fill="#1f2937" />
          <circle cx="19" cy="15" r="8" fill="#eb001b" />
          <circle cx="29" cy="15" r="8" fill="#f79e1b" fillOpacity="0.92" />
        </svg>
      );
    case "AMEX":
    case "AMERICANEXPRESS":
      return (
        <svg className={styles.brandLogo} viewBox="0 0 48 30" width="44" height="28" aria-hidden="true">
          <rect width="48" height="30" rx="5" fill="#2e77bc" />
          <text x="24" y="19" textAnchor="middle" fill="#ffffff" fontFamily="Arial, Helvetica, sans-serif" fontSize="9.5" fontWeight="900" letterSpacing="0.6">AMEX</text>
        </svg>
      );
    case "DISCOVER":
      return (
        <svg className={styles.brandLogo} viewBox="0 0 48 30" width="44" height="28" aria-hidden="true">
          <rect width="48" height="30" rx="5" fill="#ffffff" stroke="#d8e4dd" />
          <text x="21" y="18.5" textAnchor="middle" fill="#111827" fontFamily="Arial, Helvetica, sans-serif" fontSize="6.8" fontWeight="900" letterSpacing="0.3">DISCOVER</text>
          <circle cx="39" cy="15" r="4.2" fill="#f97316" />
        </svg>
      );
    case "JCB":
      return (
        <svg className={styles.brandLogo} viewBox="0 0 48 30" width="44" height="28" aria-hidden="true">
          <rect width="48" height="30" rx="5" fill="#f8fafc" stroke="#d8e4dd" />
          <rect x="7" y="5" width="11" height="20" rx="2" fill="#0e4c96" />
          <rect x="18.5" y="5" width="11" height="20" rx="2" fill="#e11d48" />
          <rect x="30" y="5" width="11" height="20" rx="2" fill="#15803d" />
          <text x="24" y="18.5" textAnchor="middle" fill="#ffffff" fontFamily="Arial, Helvetica, sans-serif" fontSize="9" fontWeight="900">JCB</text>
        </svg>
      );
    case "DINERS":
    case "DINERSCLUB":
      return (
        <svg className={styles.brandLogo} viewBox="0 0 48 30" width="44" height="28" aria-hidden="true">
          <rect width="48" height="30" rx="5" fill="#0079be" />
          <circle cx="24" cy="15" r="8.5" fill="#ffffff" />
          <path d="M21 9.5a6 6 0 0 0 0 11zm6 0v11a6 6 0 0 0 0-11z" fill="#0079be" />
        </svg>
      );
    case "UNIONPAY":
      return (
        <svg className={styles.brandLogo} viewBox="0 0 48 30" width="44" height="28" aria-hidden="true">
          <rect width="48" height="30" rx="5" fill="#f8fafc" stroke="#d8e4dd" />
          <path d="M7 25 12 5h10l-5 20z" fill="#e21836" />
          <path d="M19 25 24 5h10l-5 20z" fill="#00447c" />
          <path d="M31 25 36 5h5l-5 20z" fill="#007b84" />
          <text x="24" y="18" textAnchor="middle" fill="#ffffff" fontFamily="Arial, Helvetica, sans-serif" fontSize="7" fontWeight="900">UP</text>
        </svg>
      );
    case "MAESTRO":
      return (
        <svg className={styles.brandLogo} viewBox="0 0 48 30" width="44" height="28" aria-hidden="true">
          <rect width="48" height="30" rx="5" fill="#ffffff" stroke="#d8e4dd" />
          <circle cx="19" cy="15" r="8" fill="#eb001b" />
          <circle cx="29" cy="15" r="8" fill="#0099df" fillOpacity="0.9" />
        </svg>
      );
    case "RUPAY":
      return (
        <svg className={styles.brandLogo} viewBox="0 0 48 30" width="44" height="28" aria-hidden="true">
          <rect width="48" height="30" rx="5" fill="#ffffff" stroke="#d8e4dd" />
          <text x="20" y="18.5" textAnchor="middle" fill="#0b3b75" fontFamily="Arial, Helvetica, sans-serif" fontSize="8.5" fontWeight="900" fontStyle="italic">RuPay</text>
          <polygon points="35,9 41,15 35,21" fill="#f37021" />
          <polygon points="39,9 45,15 39,21" fill="#0f7c3e" />
        </svg>
      );
    default:
      return (
        <svg className={styles.brandLogo} viewBox="0 0 48 30" width="44" height="28" aria-hidden="true">
          <rect width="48" height="30" rx="5" fill="#eef4f0" stroke="#c8d9ce" />
          <rect x="6" y="8" width="36" height="5" fill="#62756a" />
          <rect x="6" y="19" width="14" height="3" rx="1.5" fill="#9fb2a7" />
        </svg>
      );
  }
}

const getAddressLines = (address: ExpressCheckoutBillingAddress | null | undefined): string[] => {
  const locality = [address?.city, address?.region, address?.postalCode].filter(Boolean).join(", ");
  return [address?.name, address?.company, address?.line1, address?.line2, locality, address?.country]
    .filter((line): line is string => Boolean(line?.trim()));
};

const ExpressCheckout = ({
  visible = true,
  showCard = true,
  heading,
  description,
  savedPaymentMethodsLabel,
  savedPaymentMethods = [],
  savedPaymentMethodLabels = {},
  selectedSavedPaymentMethodId,
  defaultSavedPaymentMethodId,
  onSelectSavedPaymentMethod,
  onPaymentMethodChange,
  renderSavedPaymentMethod,
  newPaymentMethodLabel,
  newPaymentMethodContent,
  children,
  className,
  style,
  testId = "express-checkout",
}: Readonly<ExpressCheckoutProps>): JSX.Element | null => {
  const generatedId = useId();
  const initialMethod = savedPaymentMethods.find((method) => method.isDefault)
    ?? savedPaymentMethods[0];
  const initialId = defaultSavedPaymentMethodId
    ?? (initialMethod ? getMethodId(initialMethod) : null);
  const [internalSelectedId, setInternalSelectedId] = useState<ExpressCheckoutMethodId | null>(initialId);
  const [expandedMethodId, setExpandedMethodId] = useState<ExpressCheckoutMethodId | null>(null);
  const controlled = selectedSavedPaymentMethodId !== undefined;
  const selectedId = controlled ? selectedSavedPaymentMethodId : internalSelectedId;
  const hasNewMethod = newPaymentMethodContent !== undefined && newPaymentMethodLabel !== undefined;

  useEffect(() => {
    if (controlled || internalSelectedId === null) return;
    const currentStillExists = savedPaymentMethods.some((method) => (
      String(getMethodId(method)) === String(internalSelectedId)
    ));
    if (currentStillExists) return;
    const nextDefault = savedPaymentMethods.find((method) => method.isDefault) ?? savedPaymentMethods[0];
    setInternalSelectedId(defaultSavedPaymentMethodId ?? (nextDefault ? getMethodId(nextDefault) : null));
  }, [controlled, defaultSavedPaymentMethodId, internalSelectedId, savedPaymentMethods]);

  if (!visible) return null;

  const selectMethod = (method: ExpressCheckoutSavedPaymentMethod): void => {
    const methodId = getMethodId(method);
    if (!controlled) setInternalSelectedId(methodId);
    const safeMethod = { ...method, cardNumber: undefined } as ExpressCheckoutSavedPaymentMethod;
    onSelectSavedPaymentMethod?.(safeMethod);
    onPaymentMethodChange?.(safeMethod);
  };

  const selectNewMethod = (): void => {
    if (!controlled) setInternalSelectedId(null);
    onPaymentMethodChange?.(null);
  };

  return (
    <section
      className={[showCard ? styles.card : "", className].filter(Boolean).join(" ")}
      style={style}
      data-testid={testId}
      data-test-id={testId}
    >
      {(heading || description) && (
        <header className={styles.header}>
          {heading && <div className={styles.heading}>{heading}</div>}
          {description && <div className={styles.description}>{description}</div>}
        </header>
      )}

      <div
        className={styles.content}
        role="radiogroup"
        aria-label={savedPaymentMethodLabels.groupAriaLabel}
      >
        {savedPaymentMethods.length > 0 && (
          <div className={styles.savedMethods} aria-label={savedPaymentMethodLabels.savedPaymentMethodsAriaLabel}>
            {savedPaymentMethodsLabel && (
              <div className={styles.savedMethodsLabel}>{savedPaymentMethodsLabel}</div>
            )}
            <div className={styles.options}>
              {savedPaymentMethods.map((method) => {
                const methodId = getMethodId(method);
                const selected = String(methodId) === String(selectedId);
                const expiry = getExpiry(method);
                const brandName = method.brandLabel
                  ?? savedPaymentMethodLabels.brandNames?.[method.cardBrand ?? ""]
                  ?? method.cardBrand;
                const addressLines = getAddressLines(method.billingAddress);
                const addressId = `express-checkout-${generatedId}-${String(methodId).replace(/[^a-zA-Z0-9_-]/g, "-")}`;

                return (
                  <div key={methodId} className={styles.option} data-selected={selected}>
                    <button
                      type="button"
                      className={styles.optionButton}
                      role="radio"
                      aria-checked={selected}
                      aria-label={method.accessibilityLabel ?? undefined}
                      onClick={() => selectMethod(method)}
                    >
                      <span className={styles.radio} aria-hidden="true">
                        {selected && <span />}
                      </span>
                      {(method.logo || method.cardBrand) && (
                        <span className={styles.logoWrap} aria-hidden="true">
                          {method.logo ?? <CardBrandLogo brand={method.cardBrand} />}
                        </span>
                      )}
                      {renderSavedPaymentMethod ? (
                        <span className={styles.customMethodContent}>
                          {renderSavedPaymentMethod(method, selected)}
                        </span>
                      ) : (
                        <span className={styles.methodContent}>
                          <span className={styles.methodTitle}>
                            {method.nickname && <strong>{method.nickname}</strong>}
                            {brandName && <span>{brandName}</span>}
                            {method.last4 && <span className={styles.lastFour}>{method.last4}</span>}
                          </span>
                          {(method.cardholderName || savedPaymentMethodLabels.cardholderFallback || expiry) && (
                            <span className={styles.methodMeta}>
                              {(method.cardholderName || savedPaymentMethodLabels.cardholderFallback) && (
                                <span>{method.cardholderName || savedPaymentMethodLabels.cardholderFallback}</span>
                              )}
                              {expiry && (
                                <span>
                                  {savedPaymentMethodLabels.expiresLabel && <>{savedPaymentMethodLabels.expiresLabel} </>}
                                  {expiry}
                                </span>
                              )}
                            </span>
                          )}
                        </span>
                      )}
                      {method.isDefault && savedPaymentMethodLabels.defaultBadge && (
                        <span className={styles.defaultBadge}>{savedPaymentMethodLabels.defaultBadge}</span>
                      )}
                    </button>

                    {addressLines.length > 0 && savedPaymentMethodLabels.billingAddressLabel && (
                      <>
                        <button
                          type="button"
                          className={styles.addressToggle}
                          aria-expanded={expandedMethodId === methodId}
                          aria-controls={addressId}
                          onClick={() => setExpandedMethodId((current) => (
                            String(current) === String(methodId) ? null : methodId
                          ))}
                        >
                          <span>{savedPaymentMethodLabels.billingAddressLabel}</span>
                          <KeyboardArrowDownRoundedIcon
                            className={[
                              styles.addressChevron,
                              expandedMethodId === methodId ? styles.addressChevronOpen : "",
                            ]
                              .filter(Boolean)
                              .join(" ")}
                            fontSize="small"
                            aria-hidden="true"
                          />
                        </button>
                        {expandedMethodId === methodId && (
                          <div id={addressId} className={styles.address}>
                            {addressLines.map((line, index) => <span key={`${index}-${line}`}>{line}</span>)}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {hasNewMethod && (
          <div className={styles.newMethod} data-selected={selectedId == null}>
            <button
              type="button"
              className={styles.newMethodButton}
              role="radio"
              aria-checked={selectedId == null}
              onClick={selectNewMethod}
            >
              <span className={styles.radio} aria-hidden="true">
                {selectedId == null && <span />}
              </span>
              <span>{newPaymentMethodLabel}</span>
            </button>
            {selectedId == null && <div className={styles.newMethodContent}>{newPaymentMethodContent}</div>}
          </div>
        )}

        {children && <div className={styles.additionalContent}>{children}</div>}
      </div>
    </section>
  );
};

export default ExpressCheckout;
