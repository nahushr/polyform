import { ToastContainer, toast, type ToastPosition } from "@simplishelf/polyform";
import { AppButton } from "@simplishelf/polyform/mui";

const POSITIONS: Array<{ position: ToastPosition; label: string }> = [
  { position: "top-right", label: "Top right" },
  { position: "top-left", label: "Top left" },
  { position: "bottom-right", label: "Bottom right" },
  { position: "bottom-left", label: "Bottom left" },
];

const TOAST_MESSAGES = {
  success: "Purchase order #PO-9402 was approved.",
  error: "Carrier rate lookup failed: API timeout.",
  info: "Syncing 1,420 warehouse SKU inventory levels.",
  warning: "Only 3 units remain in the Newark warehouse.",
};

type ToastDemoType = keyof typeof TOAST_MESSAGES;

const TOAST_TYPES: Array<{ type: ToastDemoType; label: string }> = [
  { type: "success", label: "Success" },
  { type: "error", label: "Error" },
  { type: "info", label: "Info" },
  { type: "warning", label: "Warning" },
];

const showToast = (type: ToastDemoType, position: ToastPosition): void => {
  toast[type](TOAST_MESSAGES[type], { position });
};

export function PolyFormToastDemo(): JSX.Element {
  return (
    <>
      <div style={{ width: "100%" }}>
        <p style={{ margin: "0 0 14px", color: "#64748b", fontSize: 14 }}>
          Choose a corner, then preview each notification type individually.
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
            gap: 12,
          }}
        >
          {POSITIONS.map(({ position, label }) => (
            <section
              key={position}
              style={{
                padding: 14,
                background: "#f8fafc",
                border: "1px solid #e2e8f0",
                borderRadius: 14,
              }}
            >
              <h4 style={{ margin: "0 0 10px", color: "#334155", fontSize: 13, fontWeight: 800 }}>
                {label}
              </h4>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8 }}>
                {TOAST_TYPES.map(({ type, label: typeLabel }) => (
                  <AppButton
                    key={type}
                    color={type}
                    variant="outlined"
                    size="small"
                    onClick={() => showToast(type, position)}
                  >
                    {typeLabel}
                  </AppButton>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
      {POSITIONS.map(({ position }) => (
        <ToastContainer
          key={position}
          position={position}
          closeButtonAriaLabel="Close notification"
          autoClose={4500}
          limit={4}
          newestOnTop
        />
      ))}
    </>
  );
}
