import { useState } from "react";
import { RadioInput } from "@simplishelf/polyform";

export function RadioInputDemo() {
  const [selected, setSelected] = useState("express");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
      <RadioInput
        label="Standard shipping"
        checked={selected === "standard"}
        onChange={() => setSelected("standard")}
        name="standalone-shipping"
        value="standard"
      />
      <RadioInput
        label="Express shipping"
        checked={selected === "express"}
        onChange={() => setSelected("express")}
        name="standalone-shipping"
        value="express"
      />
      <RadioInput
        label="Overnight (disabled)"
        checked={selected === "overnight"}
        onChange={() => setSelected("overnight")}
        name="standalone-shipping"
        value="overnight"
        disabled
      />
    </div>
  );
}
