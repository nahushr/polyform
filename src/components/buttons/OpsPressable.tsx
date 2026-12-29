import { forwardRef, type ButtonHTMLAttributes } from "react";

import PolyFormPressable, {
  type PolyFormPressableProps,
} from "./PolyFormPressable";

export type OpsPressableProps = ButtonHTMLAttributes<HTMLButtonElement>;

/** Button-shaped adapter retained for consumers migrating from OpsCards. */
const OpsPressable = forwardRef<HTMLButtonElement, OpsPressableProps>(
  function OpsPressable(
    {
      onClick,
      role,
      type = "button",
      "aria-label": ariaLabel,
      "aria-pressed": ariaPressed,
      "aria-checked": ariaChecked,
      "aria-expanded": ariaExpanded,
      ...props
    },
    ref,
  ): JSX.Element {
    const accessibilityState: PolyFormPressableProps["accessibilityState"] = {
      ...(typeof ariaPressed === "boolean" ? { selected: ariaPressed } : {}),
      ...(typeof ariaChecked === "boolean" ? { checked: ariaChecked } : {}),
      ...(typeof ariaExpanded === "boolean" ? { expanded: ariaExpanded } : {}),
    };

    return (
      <PolyFormPressable
        {...(props as PolyFormPressableProps)}
        ref={ref}
        type={type}
        onPress={onClick}
        accessibilityLabel={ariaLabel}
        accessibilityRole={role}
        accessibilityState={accessibilityState}
      />
    );
  },
);

OpsPressable.displayName = "OpsPressable";

export default OpsPressable;
