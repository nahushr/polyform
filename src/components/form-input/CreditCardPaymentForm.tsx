import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { useEffect, useId, useMemo, useRef } from "react";
import { useForm, useWatch } from "react-hook-form";

import AddressFormController, { type AddressFormData } from "../form/AddressFormController";
import styles from "./CreditCardPaymentForm.module.scss";

type CardBrand =
  | "visa"
  | "mastercard"
  | "amex"
  | "discover"
  | "jcb"
  | "diners"
  | "unionpay"
  | "maestro"
  | "card";

const CARD_BRAND_LABELS: Record<CardBrand, string> = {
  visa: "VISA",
  mastercard: "MASTERCARD",
  amex: "AMEX",
  discover: "DISCOVER",
  jcb: "JCB",
  diners: "DINERS CLUB",
  unionpay: "UNIONPAY",
  maestro: "MAESTRO",
  card: "CARD",
};

export interface CreditCardBillingAddress {
  addressType?: string;
  streetAddress: string;
  streetAddress2?: string;
  streetAddress3?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  nameOnAddress?: string;
  emailOnAddress?: string;
  phoneOnAddress?: string;
}

export interface CreditCardPaymentFormValue {
  cardholderName: string;
  cardNumber: string;
  expiration: string;
  cvc: string;
  firstName?: string;
  lastName?: string;
  billingAddress?: CreditCardBillingAddress;
}

export interface CreditCardPaymentFormProps {
  value: CreditCardPaymentFormValue;
  onChange: (nextValue: CreditCardPaymentFormValue) => void;
  showBillingName?: boolean;
  showBillingAddress?: boolean;
  disabled?: boolean;
  className?: string;
}

const detectBrand = (raw: string): CardBrand => {
  const digits = raw.replace(/\D/g, "");
  const firstFour = Number(digits.slice(0, 4));
  const firstSix = Number(digits.slice(0, 6));

  if (/^3[47]/.test(digits)) return "amex";
  if (digits.length >= 4 && firstFour >= 3528 && firstFour <= 3589) return "jcb";
  if (/^5[1-5]/.test(digits) || (digits.length >= 4 && firstFour >= 2221 && firstFour <= 2720)) {
    return "mastercard";
  }
  if (
    /^6011|^65|^64[4-9]/.test(digits) ||
    (digits.length >= 6 && firstSix >= 622126 && firstSix <= 622925)
  ) {
    return "discover";
  }
  if (/^(30[0-5]|36|38|39)/.test(digits)) return "diners";
  if (digits.startsWith("62")) return "unionpay";
  if (digits.startsWith("4")) return "visa";
  if (/^(50|5[6-9]|6[013-9])/.test(digits)) return "maestro";
  return "card";
};

const getCardNumberLimit = (brand: CardBrand): number => {
  if (brand === "amex") return 15;
  if (brand === "diners") return 14;
  if (brand === "unionpay" || brand === "maestro") return 19;
  return 16;
};

const formatCardNumber = (raw: string, brand: CardBrand): string => {
  const digits = raw.replace(/\D/g, "").slice(0, getCardNumberLimit(brand));
  if (brand === "amex") {
    return [digits.slice(0, 4), digits.slice(4, 10), digits.slice(10, 15)]
      .filter(Boolean)
      .join(" ");
  }
  if (brand === "diners") {
    return [digits.slice(0, 4), digits.slice(4, 10), digits.slice(10, 14)]
      .filter(Boolean)
      .join(" ");
  }
  return (digits.match(/.{1,4}/g) ?? []).join(" ");
};

const CARD_PREVIEW_CLASSES: Record<CardBrand, string> = {
  visa: styles.cardPreviewVisa,
  mastercard: styles.cardPreviewMastercard,
  amex: styles.cardPreviewAmex,
  discover: styles.cardPreviewDiscover,
  jcb: styles.cardPreviewJcb,
  diners: styles.cardPreviewDiners,
  unionpay: styles.cardPreviewUnionpay,
  maestro: styles.cardPreviewMaestro,
  card: styles.cardPreviewGeneric,
};

const fieldLabelStyle = {
  display: "block",
  fontSize: 12.5,
  fontWeight: 600,
  color: "#173e2c",
  marginBottom: 6,
} as const;

const fieldInputStyle = {
  width: "100%",
  height: 40,
  padding: "0 12px",
  borderRadius: 8,
  border: "1px solid #d5e5d9",
  background: "#ffffff",
  color: "#173e2c",
  fontSize: 13.5,
  outline: "none",
  boxSizing: "border-box" as const,
};

interface BillingAddressFormValues {
  address: AddressFormData;
}

const toAddressFormData = (address?: CreditCardBillingAddress): AddressFormData => ({
  addressType: address?.addressType ?? "Billing",
  streetAddress: address?.streetAddress ?? "",
  streetAddress2: address?.streetAddress2 ?? "",
  streetAddress3: address?.streetAddress3 ?? "",
  city: address?.city ?? "",
  state: address?.state ?? "",
  postalCode: address?.postalCode ?? "",
  country: address?.country ?? "",
  nameOnAddress: address?.nameOnAddress ?? "",
  emailOnAddress: address?.emailOnAddress ?? "",
  phoneOnAddress: address?.phoneOnAddress ?? "",
});

const areAddressesEqual = (left: AddressFormData, right: AddressFormData): boolean => (
  (Object.keys(left) as Array<keyof AddressFormData>).every((key) => left[key] === right[key])
);

function BillingAddressFields({
  value,
  disabled,
  onChange,
}: Readonly<{
  value?: CreditCardBillingAddress;
  disabled: boolean;
  onChange: (address: CreditCardBillingAddress) => void;
}>): JSX.Element {
  const addressDefaults = useMemo(() => toAddressFormData(value), [value]);
  const { control, reset, setValue } = useForm<BillingAddressFormValues>({
    defaultValues: { address: addressDefaults },
  });
  const watchedAddress = useWatch({ control, name: "address" });
  const currentAddress = watchedAddress ?? addressDefaults;
  const previousPropAddress = useRef(value);
  const lastEmittedAddress = useRef<AddressFormData | null>(null);
  const skipNextChange = useRef(false);

  useEffect(() => {
    if (previousPropAddress.current === value) return;
    previousPropAddress.current = value;

    const nextAddress = toAddressFormData(value);
    if (lastEmittedAddress.current && areAddressesEqual(nextAddress, lastEmittedAddress.current)) {
      lastEmittedAddress.current = null;
      return;
    }
    if (!areAddressesEqual(nextAddress, currentAddress)) {
      skipNextChange.current = true;
      reset({ address: nextAddress });
    }
  }, [currentAddress, reset, value]);

  useEffect(() => {
    if (skipNextChange.current) {
      skipNextChange.current = false;
      return;
    }

    const nextAddress = toAddressFormData(currentAddress);
    if (areAddressesEqual(nextAddress, toAddressFormData(value))) return;

    lastEmittedAddress.current = nextAddress;
    onChange(nextAddress);
  }, [currentAddress, onChange, value]);

  return (
    <AddressFormController
      name="address"
      control={control}
      setValue={setValue}
      disabled={disabled}
    />
  );
}

/**
 * Interactive credit card payment form with a live card preview
 * (cardholder, formatted number, expiration, detected brand) and billing fields.
 */
const CreditCardPaymentForm = ({
  value,
  onChange,
  showBillingName = true,
  showBillingAddress = true,
  disabled = false,
  className,
}: Readonly<CreditCardPaymentFormProps>): JSX.Element => {
  const inputIdPrefix = useId();
  const fieldIds = {
    cardholder: `${inputIdPrefix}-cardholder`,
    cardNumber: `${inputIdPrefix}-card-number`,
    expiration: `${inputIdPrefix}-expiration`,
    cvc: `${inputIdPrefix}-cvc`,
    firstName: `${inputIdPrefix}-first-name`,
    lastName: `${inputIdPrefix}-last-name`,
  };
  const brand = detectBrand(value.cardNumber);
  const brandLabel = CARD_BRAND_LABELS[brand];
  const brandMarkClassName = [
    styles.cardBrandMark,
    styles["cardBrandMark" + brand[0].toUpperCase() + brand.slice(1)],
  ].join(" ");
  const update = (patch: Partial<CreditCardPaymentFormValue>): void => {
    onChange({ ...value, ...patch });
  };

  return (
    <div
      className={className}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 18,
        width: "100%",
        padding: 20,
        borderRadius: 16,
        border: "1px solid #e1eae4",
        background: "#ffffff",
        boxSizing: "border-box",
      }}
    >
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 5,
            padding: "4px 10px",
            borderRadius: 999,
            border: "1px solid #c6e2d5",
            background: "#eef8f3",
            color: "#087d70",
            fontSize: 11.5,
            fontWeight: 600,
          }}
        >
          <LockOutlinedIcon sx={{ fontSize: 14 }} />
          Secure
        </span>
      </div>

      {/* Live card preview */}
      <div style={{ display: "flex", justifyContent: "center" }}>
        <div className={`${styles.cardPreview} ${CARD_PREVIEW_CLASSES[brand]}`} data-card-brand={brand}>
          <div className={styles.cardPreviewHeader}>
            <span className={styles.cardChip} aria-hidden="true" />
            {brand === "mastercard" ? (
              <span className={styles.mastercardMark} aria-hidden="true" />
            ) : (
              <span className={brandMarkClassName}>
                {brandLabel}
              </span>
            )}
          </div>

          <div className={styles.cardNumber}>
            {value.cardNumber.trim()
              ? formatCardNumber(value.cardNumber, brand)
              : "•••• •••• •••• ••••"}
          </div>

          <div className={styles.cardPreviewDetails}>
            <div className={`${styles.cardPreviewDetail} ${styles.cardholderDetail}`}>
              <span className={styles.cardPreviewLabel}>Cardholder</span>
              <strong className={styles.cardholderValue}>{value.cardholderName.trim() || "FULL NAME"}</strong>
            </div>
            <div className={styles.cardPreviewDetail}>
              <span className={styles.cardPreviewLabel}>Expires</span>
              <strong>{value.expiration.trim() || "MM/YY"}</strong>
            </div>
            <div className={styles.cardPreviewDetail}>
              <span className={styles.cardPreviewLabel}>CVC</span>
              <strong>{value.cvc.trim() || "•••"}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Form fields */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div>
          <label htmlFor={fieldIds.cardholder} style={fieldLabelStyle}>
            Name on card <span style={{ color: "#dc2626" }}>*</span>
          </label>
          <input
            id={fieldIds.cardholder}
            type="text"
            disabled={disabled}
            value={value.cardholderName}
            onChange={(e) => update({ cardholderName: e.target.value })}
            placeholder="Alex Vance"
            style={fieldInputStyle}
          />
        </div>

        <div>
          <label htmlFor={fieldIds.cardNumber} style={fieldLabelStyle}>
            Card number <span style={{ color: "#dc2626" }}>*</span>
          </label>
          <input
            id={fieldIds.cardNumber}
            type="text"
            disabled={disabled}
            inputMode="numeric"
              autoComplete="cc-number"
            value={value.cardNumber}
              onChange={(e) => {
                const cardNumber = e.target.value.replace(/[^\d\s]/g, "");
                const nextBrand = detectBrand(cardNumber);
                update({ cardNumber: cardNumber.slice(0, getCardNumberLimit(nextBrand)) });
              }}
            placeholder="4111 1111 1111 1111"
            style={fieldInputStyle}
          />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14 }}>
          <div>
            <label htmlFor={fieldIds.expiration} style={fieldLabelStyle}>
              Expiration (MM/YY) <span style={{ color: "#dc2626" }}>*</span>
            </label>
            <input
              id={fieldIds.expiration}
              type="text"
              disabled={disabled}
              value={value.expiration}
              onChange={(e) => update({ expiration: e.target.value.slice(0, 5) })}
              placeholder="12/28"
              style={fieldInputStyle}
            />
          </div>
          <div>
            <label htmlFor={fieldIds.cvc} style={fieldLabelStyle}>
              Security code (CVC) <span style={{ color: "#dc2626" }}>*</span>
            </label>
            <input
              id={fieldIds.cvc}
              type="text"
              disabled={disabled}
              inputMode="numeric"
              autoComplete="cc-csc"
              value={value.cvc}
              onChange={(e) => update({ cvc: e.target.value.replace(/\D/g, "").slice(0, 4) })}
              placeholder="123"
              style={fieldInputStyle}
            />
          </div>
        </div>

        {(showBillingName || showBillingAddress) && (
          <>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: "#173e2c", marginTop: 4 }}>
              Billing Details
            </div>
            {showBillingName && (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14 }}>
                <div>
                  <label htmlFor={fieldIds.firstName} style={fieldLabelStyle}>
                    First name <span style={{ color: "#dc2626" }}>*</span>
                  </label>
                  <input
                    id={fieldIds.firstName}
                    type="text"
                    disabled={disabled}
                    value={value.firstName ?? ""}
                    onChange={(e) => update({ firstName: e.target.value })}
                    placeholder="Alex"
                    style={fieldInputStyle}
                  />
                </div>
                <div>
                  <label htmlFor={fieldIds.lastName} style={fieldLabelStyle}>
                    Last name <span style={{ color: "#dc2626" }}>*</span>
                  </label>
                  <input
                    id={fieldIds.lastName}
                    type="text"
                    disabled={disabled}
                    value={value.lastName ?? ""}
                    onChange={(e) => update({ lastName: e.target.value })}
                    placeholder="Vance"
                    style={fieldInputStyle}
                  />
                </div>
              </div>
            )}
            {showBillingAddress && (
              <>
                <div className={styles.billingAddressTitle}>Billing address</div>
                <BillingAddressFields
                  value={value.billingAddress}
                  disabled={disabled}
                  onChange={(billingAddress) => update({ billingAddress })}
                />
              </>
            )}
          </>
        )}
      </div>

    </div>
  );
};

export default CreditCardPaymentForm;
