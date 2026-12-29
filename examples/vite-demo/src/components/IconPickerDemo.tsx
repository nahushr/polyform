import { useState } from "react";
import { IconPicker } from "@simplishelf/polyform";

export function IconPickerDemo() {
  const [iconName, setIconName] = useState("ShoppingCartOutlined");
  return (
    <IconPicker
      label="Pick an icon"
      value={iconName}
      onChange={(name) => setIconName(name)}
    />
  );
}
