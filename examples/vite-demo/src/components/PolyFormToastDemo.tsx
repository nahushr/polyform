import { PolyFormButton, toast, ToastContainer } from "@simplishelf/polyform";

export function PolyFormToastDemo(): JSX.Element {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
      <PolyFormButton onClick={() => toast.success("Changes saved successfully.")}>Success</PolyFormButton>
      <PolyFormButton variant="outlined" onClick={() => toast.info("A new shipment update is available.")}>Info</PolyFormButton>
      <ToastContainer closeButtonAriaLabel="Close notification" position="bottom-right" />
    </div>
  );
}
