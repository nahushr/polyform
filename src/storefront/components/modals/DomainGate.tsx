import type React from "react";
import {
  ActivityIndicator,
  Text,
  TextInput,
  View,
} from "react-native";
import { StorefrontCard } from "@simplishelf/opscards/storefront";
import { StorefrontPressable as Pressable } from "../common/StorefrontPressable";
import type { StringSetter } from "../../types/storefront.types";
import type { StorefrontStyles } from "../../styles/common.styles";

type DomainGateProps = {
  styles: StorefrontStyles;
  domainInput: string;
  domainError: string;
  domainBusy: boolean;
  onChange: StringSetter;
  onSubmit: () => void;
};

export const DomainGate = ({
  styles,
  domainInput,
  domainError,
  domainBusy,
  onChange,
  onSubmit,
}: DomainGateProps): React.JSX.Element => (
  <View style={styles.domainGate}>
    <StorefrontCard style={styles.domainCard}>
      <Text style={styles.domainEyebrow}>LOCAL STOREFRONT PREVIEW</Text>
      <Text style={styles.domainTitle}>Choose the client storefront</Text>
      <Text style={styles.domainDescription}>
        Enter a published Surge domain first. This selects the client whose
        catalog, branding, cart, and favourites you want to preview.
      </Text>
      <Text style={styles.domainLabel}>Storefront URL</Text>
      <TextInput
        value={domainInput}
        onChangeText={onChange}
        onSubmitEditing={onSubmit}
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="url"
        returnKeyType="done"
        style={styles.domainInput}
        placeholder="nike.surge.sh"
        placeholderTextColor="#899692"
      />
      {Boolean(domainError) && (
        <Text style={styles.domainError}>{domainError}</Text>
      )}
      <Text style={styles.domainHint}>
        You can enter either the full address, such as nike.surge.sh, or just
        the storefront name.
      </Text>
      <Pressable
        style={styles.domainButton}
        onPress={onSubmit}
        disabled={domainBusy}
      >
        {domainBusy ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.domainButtonText}>Continue to products</Text>
        )}
      </Pressable>
    </StorefrontCard>
  </View>
);
