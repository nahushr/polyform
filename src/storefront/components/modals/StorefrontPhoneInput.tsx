import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { StorefrontPressable as Pressable } from "../common/StorefrontPressable";
import {
  getCountries,
  getCountryCallingCode,
  type CountryCode,
} from "libphonenumber-js";

export interface CountryOption {
  code: CountryCode;
  name: string;
  dialCode: string;
  flag: string;
}

const PRIORITY_COUNTRIES: CountryCode[] = [
  "US",
  "IN",
  "CA",
  "GB",
  "AU",
  "DE",
  "FR",
  "JP",
  "CN",
  "BR",
  "MX",
  "IT",
  "ES",
];

const regionNames =
  typeof Intl !== "undefined" && Intl.DisplayNames
    ? new Intl.DisplayNames(["en"], { type: "region" })
    : null;

export const ALL_COUNTRIES: CountryOption[] = (() => {
  const raw = getCountries()
    .map((code): CountryOption | null => {
      try {
        const name = regionNames?.of(code) || code;
        const dialCode = getCountryCallingCode(code);
        const flag = code
          .toUpperCase()
          .split("")
          .map((char) =>
            String.fromCodePoint(127397 + (char.codePointAt(0) ?? 0)),
          )
          .join("");
        return { code, name, dialCode, flag };
      } catch {
        return null;
      }
    })
    .filter((c): c is CountryOption => c !== null);

  const priorityItems = PRIORITY_COUNTRIES.map((code) =>
    raw.find((c) => c.code === code),
  ).filter((c): c is CountryOption => c !== undefined);

  const remainingItems = raw
    .filter((c) => !PRIORITY_COUNTRIES.includes(c.code))
    .sort((a, b) => a.name.localeCompare(b.name));

  return [...priorityItems, ...remainingItems];
})();

export const parsePhoneValue = (
  val: string | null | undefined,
  defaultCountryCode: CountryCode = "US",
): { country: CountryOption; digits: string } => {
  const defaultCountry =
    ALL_COUNTRIES.find((c) => c.code === defaultCountryCode) ||
    ALL_COUNTRIES[0];

  if (!val) {
    return { country: defaultCountry, digits: "" };
  }

  const str = val.trim();
  if (!str) {
    return { country: defaultCountry, digits: "" };
  }

  const digitsOnly = str.replace(/\D/g, "");

  if (str.startsWith("+")) {
    for (const c of ALL_COUNTRIES) {
      if (digitsOnly.startsWith(c.dialCode)) {
        const remaining = digitsOnly.slice(c.dialCode.length);
        return { country: c, digits: remaining };
      }
    }
  }

  return { country: defaultCountry, digits: digitsOnly };
};

import type { StyleProp, ViewStyle } from "react-native";

export const formatPhoneNumber = (rawDigits: string): string => {
  const digits = rawDigits.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.length <= 3) {
    return `(${digits}`;
  }
  if (digits.length <= 6) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  }
  if (digits.length <= 10) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)} ${digits.slice(10, 15)}`;
};

export type StorefrontPhoneInputProps = {
  value: string;
  onChangeText: (value: string) => void;
  disabled?: boolean;
  placeholder?: string;
  style?: StyleProp<ViewStyle>;
  inputWrapperStyle?: StyleProp<ViewStyle>;
};

export const StorefrontPhoneInput = ({
  value,
  onChangeText,
  disabled = false,
  placeholder = "(555) 000-0000",
  style,
  inputWrapperStyle,
}: StorefrontPhoneInputProps): React.JSX.Element => {
  const parsed = useMemo(() => parsePhoneValue(value), [value]);
  const [selectedCountry, setSelectedCountry] = useState<CountryOption>(
    parsed.country,
  );
  const [digits, setDigits] = useState<string>(parsed.digits);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<TextInput>(null);

  useEffect(() => {
    const next = parsePhoneValue(value);
    setSelectedCountry(next.country);
    setDigits(next.digits);
  }, [value]);

  const filteredCountries = useMemo(() => {
    if (!searchQuery.trim()) return ALL_COUNTRIES;
    const q = searchQuery.toLowerCase().trim();
    return ALL_COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.dialCode.includes(q),
    );
  }, [searchQuery]);

  const emitChange = useCallback(
    (country: CountryOption, rawDigits: string) => {
      const cleanDigits = rawDigits.replace(/\D/g, "");
      if (!cleanDigits) {
        onChangeText("");
        return;
      }
      onChangeText(`+${country.dialCode} ${cleanDigits}`);
    },
    [onChangeText],
  );

  const handleCountrySelect = (country: CountryOption) => {
    setSelectedCountry(country);
    setPickerOpen(false);
    emitChange(country, digits);
  };

  const handleDigitsChange = (text: string) => {
    let raw = text.replace(/\D/g, "").slice(0, 15);
    const currentFormatted = formatPhoneNumber(digits);
    // If a formatting character was deleted (e.g. parenthesis or dash) without removing digits
    if (
      raw === digits &&
      text.length < currentFormatted.length &&
      raw.length > 0
    ) {
      raw = raw.slice(0, -1);
    }
    setDigits(raw);
    emitChange(selectedCountry, raw);
  };

  return (
    <View style={[phoneStyles.container, style]}>
      <View style={[phoneStyles.inputWrapper, inputWrapperStyle]}>
        <Pressable
          style={phoneStyles.countryButton}
          onPress={() => {
            if (disabled) return;
            setPickerOpen(true);
            setSearchQuery("");
          }}
          accessibilityLabel={`Select country code, currently +${selectedCountry.dialCode} ${selectedCountry.name}`}
          accessibilityRole="button"
          disabled={disabled}
        >
          <Text style={phoneStyles.flagText}>{selectedCountry.flag}</Text>
          <Text style={phoneStyles.dialCodeText}>
            +{selectedCountry.dialCode}
          </Text>
          <Text style={phoneStyles.arrowText}>▾</Text>
        </Pressable>

        <View style={phoneStyles.divider} />

        <TextInput
          value={formatPhoneNumber(digits)}
          onChangeText={handleDigitsChange}
          placeholder={placeholder}
          placeholderTextColor="#8a94a6"
          keyboardType="phone-pad"
          editable={!disabled}
          style={phoneStyles.textInput}
          accessibilityLabel="Phone number digits"
        />
      </View>

      <Modal
        visible={pickerOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setPickerOpen(false)}
      >
        <Pressable
          style={phoneStyles.modalOverlay}
          onPress={() => setPickerOpen(false)}
        >
          <Pressable
            style={phoneStyles.modalCard}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={phoneStyles.modalHeader}>
              <Text style={phoneStyles.modalTitle}>Select Country</Text>
              <Pressable
                iconButton
                onPress={() => setPickerOpen(false)}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Text style={phoneStyles.modalClose}>✕</Text>
              </Pressable>
            </View>

            <View style={phoneStyles.searchWrapper}>
              <TextInput
                ref={searchInputRef}
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search country or dial code..."
                placeholderTextColor="#8a94a6"
                style={phoneStyles.searchInput}
                autoFocus
                autoCapitalize="none"
              />
            </View>

            <ScrollView
              style={phoneStyles.countryList}
              keyboardShouldPersistTaps="handled"
            >
              {filteredCountries.length === 0 ? (
                <View style={phoneStyles.emptyState}>
                  <Text style={phoneStyles.emptyText}>No countries found</Text>
                </View>
              ) : (
                filteredCountries.map((item) => {
                  const isSelected = item.code === selectedCountry.code;
                  return (
                    <Pressable
                      key={item.code}
                      style={[
                        phoneStyles.countryItem,
                        isSelected && phoneStyles.countryItemSelected,
                      ]}
                      onPress={() => handleCountrySelect(item)}
                    >
                      <View style={phoneStyles.countryItemLeft}>
                        <Text style={phoneStyles.itemFlag}>{item.flag}</Text>
                        <Text
                          style={[
                            phoneStyles.itemName,
                            isSelected && phoneStyles.itemTextBold,
                          ]}
                          numberOfLines={1}
                        >
                          {item.name}
                        </Text>
                      </View>
                      <Text
                        style={[
                          phoneStyles.itemDialCode,
                          isSelected && phoneStyles.itemDialCodeSelected,
                        ]}
                      >
                        +{item.dialCode}
                      </Text>
                    </Pressable>
                  );
                })
              )}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
};

const phoneStyles = StyleSheet.create({
  container: {
    width: "100%",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8faf9",
    borderWidth: 1,
    borderColor: "#d6e0dc",
    borderRadius: 8,
    minHeight: 44,
    overflow: "hidden",
  },
  countryButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 10,
    minHeight: 44,
    gap: 6,
    backgroundColor: "#f0f4f2",
  },
  flagText: {
    fontSize: 18,
    lineHeight: 20,
  },
  dialCodeText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#172322",
  },
  arrowText: {
    fontSize: 12,
    color: "#61706e",
    marginLeft: -2,
  },
  divider: {
    width: 1,
    height: "65%",
    backgroundColor: "#d6e0dc",
  },
  textInput: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: "#172322",
    backgroundColor: "transparent",
    ...Platform.select({
      web: {
        outlineStyle: "none",
      } as any,
    }),
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.55)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    zIndex: 9999,
  },
  modalCard: {
    width: "100%",
    maxWidth: 380,
    maxHeight: 460,
    backgroundColor: "#ffffff",
    borderRadius: 14,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
    overflow: "hidden",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e9e7",
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#172322",
  },
  modalClose: {
    fontSize: 18,
    color: "#61706e",
    fontWeight: "600",
    padding: 4,
  },
  searchWrapper: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e9e7",
    backgroundColor: "#fbfcfc",
  },
  searchInput: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#d6e0dc",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 13,
    color: "#172322",
    ...Platform.select({
      web: {
        outlineStyle: "none",
      } as any,
    }),
  },
  countryList: {
    maxHeight: 330,
  },
  countryItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f4f2",
  },
  countryItemSelected: {
    backgroundColor: "#e8f5f3",
  },
  countryItemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flex: 1,
    marginRight: 10,
  },
  itemFlag: {
    fontSize: 20,
    lineHeight: 22,
  },
  itemName: {
    fontSize: 13,
    color: "#172322",
    flex: 1,
  },
  itemTextBold: {
    fontWeight: "700",
    color: "#127c78",
  },
  itemDialCode: {
    fontSize: 12,
    fontWeight: "600",
    color: "#61706e",
  },
  itemDialCodeSelected: {
    color: "#127c78",
    fontWeight: "700",
  },
  emptyState: {
    padding: 24,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 13,
    color: "#8a94a6",
  },
});

export default StorefrontPhoneInput;
