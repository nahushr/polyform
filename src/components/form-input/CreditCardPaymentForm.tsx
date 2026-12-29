import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

export interface CreditCardPaymentFormValue {
  cardholderName: string;
  cardNumber: string;
  expiration: string;
  cvc: string;
  firstName?: string;
  lastName?: string;
}

export interface CreditCardPaymentFormProps {
  value: CreditCardPaymentFormValue;
  onChange: (nextValue: CreditCardPaymentFormValue) => void;
  showBillingName?: boolean;
  onSave?: () => void;
  onCancel?: () => void;
  saveLabel?: string;
  disabled?: boolean;
  className?: string;
}

const formatCardNumber = (raw: string): string => {
  const digits = raw.replace(/\D/g, "").slice(0, 16);
  const groups = digits.match(/.{1,4}/g) ?? [];
  return groups.join(" ").padEnd(19, "•").replace(/•+/g, (m) => m);
};

const detectBrand = (raw: string): string => {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("4")) return "VISA";
  if (/^(5[1-5]|2[2-7])/.test(digits)) return "MASTERCARD";
  if (/^3[47]/.test(digits)) return "AMEX";
  if (/^6(?:011|5)/.test(digits)) return "DISCOVER";
  return "CARD";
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

/**
 * Interactive credit card payment form with a live card preview
 * (cardholder, formatted number, expiration, detected brand) and billing fields.
 */
const CreditCardPaymentForm = ({
  value,
  onChange,
  showBillingName = true,
  onSave,
  onCancel,
  saveLabel = "Save changes",
  disabled = false,
  className,
}: Readonly<CreditCardPaymentFormProps>): JSX.Element => {
  const brand = detectBrand(value.cardNumber);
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
        <div
          style={{
            width: "100%",
            maxWidth: 340,
            minHeight: 190,
            borderRadius: 16,
            padding: 22,
            background: "linear-gradient(135deg, #2563eb 0%, #3b82f6 55%, #1d4ed8 100%)",
            color: "#ffffff",
            boxShadow: "0 14px 28px rgba(37, 99, 235, 0.25)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            boxSizing: "border-box",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                width: 38,
                height: 28,
                borderRadius: 6,
                background: "linear-gradient(135deg, #fde68a 0%, #d97706 100%)",
                border: "1px solid rgba(255,255,255,0.4)",
              }}
            />
            <span style={{ fontSize: 12, opacity: 0.85, fontWeight: 600, letterSpacing: "0.06em" }}>
              •••
            </span>
          </div>

          <div
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontSize: 18,
              letterSpacing: "0.08em",
              fontWeight: 600,
              margin: "12px 0",
            }}
          >
            {value.cardNumber.trim() ? formatCardNumber(value.cardNumber) : "4111 1111 1111 1111"}
          </div>

          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 12 }}>
            <div>
              <div style={{ fontSize: 9.5, letterSpacing: "0.08em", opacity: 0.75, textTransform: "uppercase" }}>
                Cardholder Name
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, textTransform: "uppercase", marginTop: 2 }}>
                {value.cardholderName.trim() || "FULL NAME"}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 9.5, letterSpacing: "0.08em", opacity: 0.75, textTransform: "uppercase" }}>
                Expires
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, marginTop: 2 }}>
                {value.expiration.trim() || "MM/YY"}
              </div>
            </div>
            <div style={{ fontSize: 18, fontWeight: 900, fontStyle: "italic", letterSpacing: "0.04em" }}>
              {brand}
            </div>
          </div>
        </div>
      </div>

      {/* Form fields */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div>
          <label style={fieldLabelStyle}>
            Name on card <span style={{ color: "#dc2626" }}>*</span>
          </label>
          <input
            type="text"
            disabled={disabled}
            value={value.cardholderName}
            onChange={(e) => update({ cardholderName: e.target.value })}
            placeholder="Alex Vance"
            style={fieldInputStyle}
          />
        </div>

        <div>
          <label style={fieldLabelStyle}>
            Card number <span style={{ color: "#dc2626" }}>*</span>
          </label>
          <input
            type="text"
            disabled={disabled}
            inputMode="numeric"
            value={value.cardNumber}
            onChange={(e) => update({ cardNumber: e.target.value.replace(/[^\d\s]/g, "").slice(0, 19) })}
            placeholder="4111 1111 1111 1111"
            style={fieldInputStyle}
          />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14 }}>
          <div>
            <label style={fieldLabelStyle}>
              Expiration (MM/YY) <span style={{ color: "#dc2626" }}>*</span>
            </label>
            <input
              type="text"
              disabled={disabled}
              value={value.expiration}
              onChange={(e) => update({ expiration: e.target.value.slice(0, 5) })}
              placeholder="12/28"
              style={fieldInputStyle}
            />
          </div>
          <div>
            <label style={fieldLabelStyle}>
              Security code (CVC) <span style={{ color: "#dc2626" }}>*</span>
            </label>
            <input
              type="text"
              disabled={disabled}
              inputMode="numeric"
              value={value.cvc}
              onChange={(e) => update({ cvc: e.target.value.replace(/\D/g, "").slice(0, 4) })}
              placeholder="123"
              style={fieldInputStyle}
            />
          </div>
        </div>

        {showBillingName && (
          <>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: "#173e2c", marginTop: 4 }}>
              Billing Details
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14 }}>
              <div>
                <label style={fieldLabelStyle}>
                  First name <span style={{ color: "#dc2626" }}>*</span>
                </label>
                <input
                  type="text"
                  disabled={disabled}
                  value={value.firstName ?? ""}
                  onChange={(e) => update({ firstName: e.target.value })}
                  placeholder="Alex"
                  style={fieldInputStyle}
                />
              </div>
              <div>
                <label style={fieldLabelStyle}>
                  Last name <span style={{ color: "#dc2626" }}>*</span>
                </label>
                <input
                  type="text"
                  disabled={disabled}
                  value={value.lastName ?? ""}
                  onChange={(e) => update({ lastName: e.target.value })}
                  placeholder="Vance"
                  style={fieldInputStyle}
                />
              </div>
            </div>
          </>
        )}
      </div>

      {(onCancel || onSave) && (
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 10,
            paddingTop: 12,
            borderTop: "1px solid #eef3f0",
          }}
        >
          {onCancel && (
            <button
              type="button"
              disabled={disabled}
              onClick={onCancel}
              style={{
                height: 38,
                padding: "0 16px",
                borderRadius: 8,
                border: "1px solid #d5e5d9",
                background: "#ffffff",
                color: "#2e463b",
                fontSize: 13,
                fontWeight: 600,
                cursor: disabled ? "not-allowed" : "pointer",
              }}
            >
              Cancel
            </button>
          )}
          {onSave && (
            <button
              type="button"
              disabled={disabled}
              onClick={onSave}
              style={{
                height: 38,
                padding: "0 18px",
                borderRadius: 8,
                border: "1px solid #087d70",
                background: "#087d70",
                color: "#ffffff",
                fontSize: 13,
                fontWeight: 600,
                cursor: disabled ? "not-allowed" : "pointer",
              }}
            >
              {saveLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default CreditCardPaymentForm;
