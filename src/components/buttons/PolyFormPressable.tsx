import { forwardRef, useState } from "react";
import type {
  CSSProperties,
  MouseEventHandler,
  PointerEventHandler,
  ReactNode,
} from "react";
import ButtonBase, { type ButtonBaseProps } from "@mui/material/ButtonBase";

export interface PolyFormPressableState {
  pressed: boolean;
}

export type PolyFormPressableStyle =
  | CSSProperties
  | false
  | null
  | undefined
  | readonly (CSSProperties | false | null | undefined)[]
  | ((state: PolyFormPressableState) =>
      | CSSProperties
      | false
      | null
      | undefined);

export interface PolyFormPressableProps extends Omit<
  ButtonBaseProps,
  "onClick" | "style"
> {
  accessibilityHint?: string;
  accessibilityLabel?: string;
  accessibilityRole?: string;
  accessibilityState?: {
    busy?: boolean;
    checked?: boolean;
    disabled?: boolean;
    expanded?: boolean;
    selected?: boolean;
  };
  focusable?: boolean;
  hitSlop?: number | { bottom?: number; left?: number; right?: number; top?: number };
  nativeID?: string;
  onHoverIn?: PointerEventHandler<HTMLButtonElement>;
  onHoverOut?: PointerEventHandler<HTMLButtonElement>;
  onPress?: MouseEventHandler<HTMLButtonElement>;
  onPressIn?: PointerEventHandler<HTMLButtonElement>;
  onPressOut?: PointerEventHandler<HTMLButtonElement>;
  style?: Exclude<PolyFormPressableStyle, undefined>;
  testID?: string;
  /** Native button behavior; use submit for form submission controls. */
  type?: "button" | "submit" | "reset";
  children?: ReactNode;
}

const flattenStyle = (
  style: PolyFormPressableStyle,
  pressed: boolean,
): CSSProperties | undefined => {
  const resolved = typeof style === "function" ? style({ pressed }) : style;
  if (!resolved) return undefined;
  if (!Array.isArray(resolved)) {
    return typeof resolved === "object" ? (resolved as CSSProperties) : undefined;
  }
  return Object.assign(
    {},
    ...(resolved as readonly (CSSProperties | false | null | undefined)[]).filter(
      (entry): entry is CSSProperties =>
        Boolean(entry) && typeof entry === "object",
    ),
  );
};

/**
 * Cross-app pressable surface with React Native-style press state on web.
 * Apps can supply their own visuals through `style` and keep behavior in
 * `onPress`; the component handles pointer, keyboard, and accessibility state.
 */
export const PolyFormPressable = forwardRef<HTMLButtonElement, PolyFormPressableProps>(function PolyFormPressable({
  accessibilityHint,
  accessibilityLabel,
  accessibilityRole,
  accessibilityState,
  children,
  disabled = false,
  focusable = true,
  hitSlop: _hitSlop,
  nativeID,
  onHoverIn,
  onHoverOut,
  onPointerDown,
  onPointerEnter,
  onPointerLeave,
  onPointerUp,
  onPress,
  onPressIn,
  onPressOut,
  role,
  style,
  tabIndex,
  testID,
  type = "button",
  ...props
}, ref): JSX.Element {
  const [pressed, setPressed] = useState(false);
  const isDisabled = disabled || accessibilityState?.disabled === true;

  const handlePointerDown: PointerEventHandler<HTMLButtonElement> = (event) => {
    if (!isDisabled) setPressed(true);
    onPressIn?.(event);
    onPointerDown?.(event);
  };
  const handlePointerUp: PointerEventHandler<HTMLButtonElement> = (event) => {
    setPressed(false);
    onPressOut?.(event);
    onPointerUp?.(event);
  };
  const handlePointerEnter: PointerEventHandler<HTMLButtonElement> = (event) => {
    onHoverIn?.(event);
    onPointerEnter?.(event);
  };
  const handlePointerLeave: PointerEventHandler<HTMLButtonElement> = (event) => {
    setPressed(false);
    onHoverOut?.(event);
    onPointerLeave?.(event);
  };

  return (
    <ButtonBase
      {...props}
      ref={ref}
      component="button"
      type={type}
      disabled={isDisabled}
      disableRipple
      id={nativeID}
      role={accessibilityRole ?? role}
      aria-label={accessibilityLabel}
      aria-description={accessibilityHint}
      aria-pressed={accessibilityState?.selected ?? accessibilityState?.checked}
      aria-expanded={accessibilityState?.expanded}
      aria-busy={accessibilityState?.busy}
      data-testid={testID}
      tabIndex={focusable ? tabIndex : -1}
      onClick={onPress}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      style={{
        display: "flex",
        color: "inherit",
        font: "inherit",
        textAlign: "inherit",
        ...flattenStyle(style, pressed),
      }}
    >
      {children}
    </ButtonBase>
  );
});

export default PolyFormPressable;
