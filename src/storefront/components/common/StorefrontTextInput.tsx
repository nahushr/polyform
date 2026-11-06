import type React from "react";
import { TextInput } from "react-native";
import type { TextInputProps } from "react-native";

/** Shared storefront text input primitive owned by PolyForm. */
export const StorefrontTextInput = (
  props: TextInputProps,
): React.JSX.Element => <TextInput {...props} />;

export default StorefrontTextInput;
