import { useState } from "react";
import { OpsModal, OpsModalContent, PolyFormButton } from "@simplishelf/polyform";

export function OpsModalDemo(): JSX.Element {
  const [open, setOpen] = useState(false);
  return (
    <>
      <PolyFormButton onClick={() => setOpen(true)}>
        Open details modal
      </PolyFormButton>
      <OpsModal
        open={open}
        onClose={() => setOpen(false)}
        title="Shipment details"
        subtitle="Order ORD-2048 · carrier pickup scheduled"
        closeButtonLabel="Close shipment details"
        actions={<PolyFormButton onClick={() => setOpen(false)}>Done</PolyFormButton>}
      >
        <OpsModalContent>
          <p style={{ margin: 0 }}>Your shipment is packed and ready for pickup at the Northstar warehouse.</p>
        </OpsModalContent>
      </OpsModal>
    </>
  );
}
