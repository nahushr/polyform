import type React from "react";
import {
  StorefrontHeaderVisual,
  type StorefrontHeaderVisualProps,
} from "@simplishelf/opscards/storefront";
import { StorefrontPressable } from "../common/StorefrontPressable";

export type StorefrontHeaderProps = Omit<StorefrontHeaderVisualProps, "PressableComponent">;

export const StorefrontHeader = (props: StorefrontHeaderProps): React.JSX.Element => (
  <StorefrontHeaderVisual {...props} PressableComponent={StorefrontPressable} />
);
