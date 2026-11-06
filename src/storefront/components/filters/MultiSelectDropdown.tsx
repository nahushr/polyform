import type React from "react";
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { StorefrontPressable as Pressable } from "../common/StorefrontPressable";
import { StorefrontTextInput } from "../common/StorefrontTextInput";
import type { StorefrontStyles } from "../../styles/common.styles";

type MultiSelectDropdownProps = {
  styles: StorefrontStyles;
  label: string;
  options: string[];
  selected: string[];
  onChange: (nextSelected: string[]) => void;
  placeholder?: string;
};

export const MultiSelectDropdown = ({
  styles,
  label,
  options,
  selected,
  onChange,
  placeholder = `Select ${label}`,
}: MultiSelectDropdownProps): React.JSX.Element => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredOptions = options.filter((opt) =>
    opt.toLowerCase().includes(search.toLowerCase()),
  );

  const toggleOption = (option: string) => {
    if (selected.includes(option)) {
      onChange(selected.filter((item) => item !== option));
    } else {
      onChange([...selected, option]);
    }
  };

  const selectAll = () => {
    onChange([...options]);
  };

  const clearAll = () => {
    onChange([]);
  };

  const getTriggerText = () => {
    if (selected.length === 0) return placeholder;
    if (selected.length === 1) return selected[0];
    return `${selected[0]} (+${selected.length - 1} more)`;
  };

  return (
    <View style={styles.filterField}>
      <Text style={styles.filterLabel}>{label}</Text>
      <View style={styles.dropdownContainer}>
        <Pressable
          style={[
            styles.dropdownTrigger,
            isOpen && styles.dropdownTriggerActive,
          ]}
          onPress={() => setIsOpen((prev) => !prev)}
        >
          <Text
            style={
              selected.length > 0
                ? styles.dropdownTriggerText
                : styles.dropdownPlaceholder
            }
            numberOfLines={1}
          >
            {getTriggerText()}
          </Text>
          <Text style={styles.chevron}>{isOpen ? "⌃" : "⌄"}</Text>
        </Pressable>

        {isOpen && (
          <View style={styles.dropdownMenu}>
            {options.length > 5 && (
              <View style={{ paddingHorizontal: 10, paddingBottom: 6 }}>
                <StorefrontTextInput
                  value={search}
                  onChangeText={setSearch}
                  placeholder={`Search ${label.toLowerCase()}…`}
                  placeholderTextColor="#8a94a6"
                  style={[styles.input, { paddingVertical: 5, fontSize: 12 }]}
                />
              </View>
            )}

            <View style={styles.dropdownHeader}>
              <Pressable onPress={selectAll}>
                <Text style={styles.dropdownActionText}>Select all</Text>
              </Pressable>
              <Pressable onPress={clearAll}>
                <Text style={styles.dropdownActionText}>Clear</Text>
              </Pressable>
            </View>

            <ScrollView style={styles.dropdownScroll} nestedScrollEnabled>
              {filteredOptions.length === 0 ? (
                <View style={{ padding: 10 }}>
                  <Text style={{ color: "#8a94a6", fontSize: 12 }}>
                    No matching {label.toLowerCase()}
                  </Text>
                </View>
              ) : (
                filteredOptions.map((option) => {
                  const isChecked = selected.includes(option);
                  return (
                    <Pressable
                      key={option}
                      style={[
                        styles.dropdownItem,
                        isChecked && styles.dropdownItemSelected,
                      ]}
                      onPress={() => toggleOption(option)}
                    >
                      <View
                        style={[
                          styles.checkbox,
                          isChecked && styles.checkboxSelected,
                        ]}
                      >
                        {isChecked && (
                          <Text style={styles.checkboxCheck}>✓</Text>
                        )}
                      </View>
                      <Text
                        style={[
                          styles.dropdownItemText,
                          isChecked && styles.dropdownItemTextSelected,
                        ]}
                        numberOfLines={1}
                      >
                        {option}
                      </Text>
                    </Pressable>
                  );
                })
              )}
            </ScrollView>
          </View>
        )}
      </View>

      {/* Selected chips row */}
      {selected.length > 0 && (
        <View style={styles.selectedTagsRow}>
          {selected.map((item) => (
            <Pressable
              key={item}
              style={styles.selectedTag}
              onPress={() => toggleOption(item)}
            >
              <Text style={styles.selectedTagText}>{item}</Text>
              <Text style={styles.selectedTagClose}>×</Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
};
