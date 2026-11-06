import type React from "react";
import { Pressable } from "react-native";
import type { PressableProps } from "react-native";

export type StorefrontPressableProps = PressableProps & {
  cardSurface?: boolean;
  iconButton?: boolean;
  className?: string;
};

export const StorefrontPressable = ({
  cardSurface: _cardSurface,
  iconButton: _iconButton,
  className,
  ...props
}: StorefrontPressableProps): React.JSX.Element => (
  <Pressable {...props} {...({ className } as Record<string, unknown>)} />
);

export default StorefrontPressable;
