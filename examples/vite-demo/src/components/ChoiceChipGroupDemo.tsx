import { useState } from "react";
import { ChoiceChipGroupInput } from "@simplishelf/polyform";

export function ChoiceChipGroupDemo() {
  const [chip, setChip] = useState("standard");
  const [plainChip, setPlainChip] = useState("medium");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: "#405b4d", marginBottom: 8 }}>With color swatch</div>
        <ChoiceChipGroupInput
          ariaLabel="Shipping speed"
          color="#087d70"
          options={[
            { value: "economy", label: "Economy", backgroundColor: "#f0f9ff", textColor: "#0369a1", swatchColor: "#0284c7" },
            { value: "standard", label: "Standard", backgroundColor: "#eef8f3", textColor: "#087d70", swatchColor: "#087d70" },
            { value: "express", label: "Express", backgroundColor: "#fff7ed", textColor: "#c2410c", swatchColor: "#ea580c" },
            { value: "overnight", label: "Overnight", backgroundColor: "#f5f3ff", textColor: "#6d28d9", swatchColor: "#7c3aed" },
          ]}
          value={chip}
          onChange={(next) => setChip(String(next))}
        />
      </div>
      <div>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: "#405b4d", marginBottom: 8 }}>Without color box (showSwatch=&#123;false&#125;)</div>
        <ChoiceChipGroupInput
          ariaLabel="Priority level"
          color="#087d70"
          showSwatch={false}
          options={[
            { value: "low", label: "Low" },
            { value: "medium", label: "Medium" },
            { value: "high", label: "High" },
            { value: "urgent", label: "Urgent" },
          ]}
          value={plainChip}
          onChange={(next) => setPlainChip(String(next))}
        />
      </div>
    </div>
  );
}
