import type React from "react";
import {
  StorefrontFooterVisual,
  type StorefrontFooterVisualProps,
} from "@simplishelf/opscards/storefront";
import { StorefrontPressable } from "../common/StorefrontPressable";

export type StorefrontFooterProps = Omit<StorefrontFooterVisualProps, "PressableComponent">;

export const StorefrontFooter = (props: StorefrontFooterProps): React.JSX.Element => (
  <StorefrontFooterVisual {...props} PressableComponent={StorefrontPressable} />
);
