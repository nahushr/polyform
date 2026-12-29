import { OpsChip } from "@simplishelf/polyform";

export function OpsChipDemo(): JSX.Element {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
      <OpsChip kind="status" value="processing" labels={{ processing: "Processing" }} tone="teal" />
      <OpsChip kind="count" value={18} countLabel="Products" tone="green" />
      <OpsChip
        kind="list"
        items={[{ id: "verified", label: "Verified", tone: "green" }, { id: "priority", label: "Priority", tone: "amber" }, { id: "web", label: "Website", tone: "blue" }]}
        maxItems={3}
      />
    </div>
  );
}
