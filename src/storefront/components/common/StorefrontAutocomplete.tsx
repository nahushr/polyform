import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { StorefrontPressable as Pressable } from "./StorefrontPressable";

export interface AutocompleteOption {
  value: string;
  label: string;
  subLabel?: string;
}

export interface StorefrontAutocompleteProps {
  value: string;
  onChange: (value: string, option?: AutocompleteOption) => void;
  options: Array<AutocompleteOption | string>;
  placeholder?: string;
  disabled?: boolean;
  maxHeight?: number;
  dropUp?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  testID?: string;
}

export const StorefrontAutocomplete: React.FC<StorefrontAutocompleteProps> = ({
  value,
  onChange,
  options,
  placeholder = "Select or type...",
  disabled = false,
  maxHeight = 220,
  dropUp = false,
  onOpenChange,
  testID,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState(value || "");
  const [isSearching, setIsSearching] = useState(false);
  const containerRef = useRef<View>(null);

  // Normalize options into AutocompleteOption objects
  const normalizedOptions = useMemo<AutocompleteOption[]>(() => {
    return options.map((opt) => {
      if (typeof opt === "string") {
        return { value: opt, label: opt };
      }
      return opt;
    });
  }, [options]);

  // Keep query in sync when external value changes and dropdown is closed
  useEffect(() => {
    if (!isOpen) {
      setQuery(value || "");
      setIsSearching(false);
    }
  }, [value, isOpen]);

  // Filter options based on typed query
  const filteredOptions = useMemo(() => {
    const q = query.trim().toLowerCase();
    // If user has not typed or query is empty, show all options for easy browsing
    if (!isSearching || !q) {
      return normalizedOptions;
    }
    // When user is typing, actively filter based on typed query
    return normalizedOptions.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) ||
        (opt.subLabel && opt.subLabel.toLowerCase().includes(q)) ||
        opt.value.toLowerCase().includes(q),
    );
  }, [query, isSearching, normalizedOptions]);

  // Web outside click listener to close dropdown
  useEffect(() => {
    if (Platform.OS !== "web" || !isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // If clicked inside container or dropdown, do not close
      const container = containerRef.current as unknown as HTMLElement | null;
      if (container && (container === target || container.contains?.(target))) {
        return;
      }
      if (
        target.closest &&
        (target.closest(`[data-testid="${testID}"]`) ||
          target.closest(
            `[data-autocomplete-id="${testID || "storefront-autocomplete"}"]`,
          ))
      ) {
        return;
      }
      setIsOpen(false);
      onOpenChange?.(false);
      setIsSearching(false);
      setQuery(value || "");
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, value, testID, onOpenChange]);

  const handleSelect = (option: AutocompleteOption) => {
    setQuery(option.label);
    setIsSearching(false);
    onChange(option.value, option);
    setIsOpen(false);
    onOpenChange?.(false);
  };

  const handleClear = () => {
    setQuery("");
    setIsSearching(false);
    onChange("", undefined);
    setIsOpen(true);
    onOpenChange?.(true);
  };

  const handleInputChange = (text: string) => {
    setQuery(text);
    setIsSearching(true);
    onChange(text, undefined);
    if (!isOpen) {
      setIsOpen(true);
      onOpenChange?.(true);
    }
  };

  const toggleDropdown = () => {
    if (disabled) return;
    if (isOpen) {
      setIsOpen(false);
      onOpenChange?.(false);
      setIsSearching(false);
      setQuery(value || "");
    } else {
      setIsSearching(false);
      setIsOpen(true);
      onOpenChange?.(true);
    }
  };

  return (
    <View
      ref={containerRef}
      style={[styles.container, isOpen && { zIndex: 99999 }]}
      testID={testID}
      {...(Platform.OS === "web"
        ? ({
            "data-autocomplete-id": testID || "storefront-autocomplete",
            dataSet: { autocompleteId: testID || "storefront-autocomplete" },
          } as any)
        : {})}
    >
      <View
        style={[
          styles.inputWrapper,
          disabled && styles.inputWrapperDisabled,
          isOpen && styles.inputWrapperOpen,
        ]}
      >
        <TextInput
          value={query}
          onChangeText={handleInputChange}
          onFocus={() => {
            if (!disabled) {
              setIsOpen(true);
              onOpenChange?.(true);
            }
          }}
          placeholder={placeholder}
          placeholderTextColor="#9ca3af"
          editable={!disabled}
          style={[styles.input, disabled && styles.inputDisabled]}
          testID={testID}
        />

        <View style={styles.actionButtons}>
          {Boolean(query) && !disabled && (
            <Pressable
              iconButton
              onPress={handleClear}
              hitSlop={8}
              style={styles.iconButton}
              accessibilityLabel="Clear selection"
            >
              <Text style={styles.clearIcon}>×</Text>
            </Pressable>
          )}

          <Pressable
            iconButton
            onPress={toggleDropdown}
            disabled={disabled}
            hitSlop={8}
            style={styles.iconButton}
            accessibilityLabel="Toggle options"
          >
            <Text style={[styles.arrowIcon, isOpen && styles.arrowIconOpen]}>
              ▾
            </Text>
          </Pressable>
        </View>
      </View>

      {isOpen && !disabled && (
        <View
          style={[
            styles.dropdown,
            dropUp && styles.dropdownUp,
            { maxHeight },
            Platform.OS === "web"
              ? ({
                  boxShadow:
                    "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
                } as any)
              : {},
          ]}
        >
          <ScrollView
            keyboardShouldPersistTaps="handled"
            nestedScrollEnabled
            style={{ maxHeight }}
          >
            {filteredOptions.length === 0 ? (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No matching options</Text>
              </View>
            ) : (
              filteredOptions.map((opt) => {
                const isSelected =
                  opt.value.toLowerCase() === (value || "").toLowerCase() ||
                  opt.label.toLowerCase() === (value || "").toLowerCase();

                return (
                  <Pressable
                    key={opt.value}
                    onPress={() => handleSelect(opt)}
                    onPressIn={() => {
                      if (Platform.OS === "web") {
                        handleSelect(opt);
                      }
                    }}
                    style={({ hovered }: any) => [
                      styles.optionItem,
                      isSelected && styles.optionItemSelected,
                      hovered && styles.optionItemHovered,
                    ]}
                  >
                    <View style={styles.optionLabelContainer}>
                      <Text
                        style={[
                          styles.optionLabel,
                          isSelected && styles.optionLabelSelected,
                        ]}
                      >
                        {opt.label}
                      </Text>
                      {Boolean(opt.subLabel) && (
                        <Text style={styles.optionSubLabel}>
                          {opt.subLabel}
                        </Text>
                      )}
                    </View>
                    {isSelected && <Text style={styles.checkmarkIcon}>✓</Text>}
                  </Pressable>
                );
              })
            )}
          </ScrollView>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "relative",
    width: "100%",
    zIndex: 20,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#d2d6dc",
    backgroundColor: "#ffffff",
    paddingLeft: 14,
    paddingRight: 10,
  },
  inputWrapperDisabled: {
    backgroundColor: "#f4f5f7",
    borderColor: "#e5e7eb",
  },
  inputWrapperOpen: {
    borderColor: "#111827",
  },
  input: {
    flex: 1,
    height: "100%",
    fontSize: 15,
    color: "#111827",
    padding: 0,
    outlineStyle: "none" as any,
  },
  inputDisabled: {
    color: "#9ca3af",
  },
  actionButtons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  iconButton: {
    padding: 4,
    justifyContent: "center",
    alignItems: "center",
  },
  clearIcon: {
    fontSize: 18,
    color: "#9ca3af",
    fontWeight: "600",
    lineHeight: 18,
  },
  arrowIcon: {
    fontSize: 14,
    color: "#6b7280",
    lineHeight: 14,
  },
  arrowIconOpen: {
    transform: [{ rotate: "180deg" }],
  },
  dropdown: {
    position: "absolute",
    top: 52,
    left: 0,
    right: 0,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    overflow: "hidden",
    zIndex: 9999,
    elevation: 8,
  },
  dropdownUp: {
    top: "auto" as any,
    bottom: 52,
  },
  emptyContainer: {
    padding: 16,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 14,
    color: "#9ca3af",
  },
  optionItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#f3f4f6",
  },
  optionItemHovered: {
    backgroundColor: "#f9fafb",
  },
  optionItemSelected: {
    backgroundColor: "#f0fdf4",
  },
  optionLabelContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  optionLabel: {
    fontSize: 14,
    color: "#1f2937",
    fontWeight: "400",
  },
  optionLabelSelected: {
    color: "#111827",
    fontWeight: "600",
  },
  optionSubLabel: {
    fontSize: 12,
    color: "#6b7280",
    backgroundColor: "#f3f4f6",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  checkmarkIcon: {
    fontSize: 14,
    color: "#059669",
    fontWeight: "700",
    marginLeft: 8,
  },
});
