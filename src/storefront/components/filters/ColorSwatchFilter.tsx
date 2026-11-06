import type React from "react";
import { Text, View } from "react-native";
import { StorefrontPressable as Pressable } from "../common/StorefrontPressable";
import type { StorefrontStyles } from "../../styles/common.styles";

export type ColorItem = {
  name: string;
  hex: string;
};

export const POPULAR_COLORS: ColorItem[] = [
  { name: "Black", hex: "#111827" },
  { name: "White", hex: "#ffffff" },
  { name: "Grey", hex: "#9ca3af" },
  { name: "Blue", hex: "#2563eb" },
  { name: "Navy", hex: "#1e3a8a" },
  { name: "Red", hex: "#dc2626" },
  { name: "Green", hex: "#16a34a" },
  { name: "Teal", hex: "#0d9488" },
  { name: "Yellow", hex: "#eab308" },
  { name: "Orange", hex: "#ea580c" },
  { name: "Pink", hex: "#ec4899" },
  { name: "Purple", hex: "#9333ea" },
  { name: "Brown", hex: "#78350f" },
  { name: "Beige", hex: "#f5f5dc" },
];

type ColorSwatchFilterProps = {
  styles: StorefrontStyles;
  availableColors: ColorItem[];
  selectedColors: string[];
  onChange: (colors: string[]) => void;
};

export const ColorSwatchFilter = ({
  styles,
  availableColors,
  selectedColors,
  onChange,
}: ColorSwatchFilterProps): React.JSX.Element => {
  const toggleColor = (name: string) => {
    if (selectedColors.includes(name)) {
      onChange(selectedColors.filter((c) => c !== name));
    } else {
      onChange([...selectedColors, name]);
    }
  };

  return (
    <View style={styles.colorFilterField}>
      <Text style={styles.filterLabel}>Color</Text>
      <View style={styles.swatchesGrid}>
        {availableColors.length === 0 && (
          <Text style={styles.swatchLabel}>No colors available</Text>
        )}
        {availableColors.map((color) => {
          const hex = /^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i.test(
            color.hex,
          )
            ? color.hex
            : "#a1a1aa";
          const isSelected = selectedColors.includes(color.name);
          const normalized = hex.slice(1);
          const expanded =
            normalized.length <= 4
              ? normalized
                  .slice(0, 3)
                  .split("")
                  .map((digit) => `${digit}${digit}`)
                  .join("")
              : normalized.slice(0, 6);
          const red = Number.parseInt(expanded.slice(0, 2), 16);
          const green = Number.parseInt(expanded.slice(2, 4), 16);
          const blue = Number.parseInt(expanded.slice(4, 6), 16);
          const isLight = (red * 299 + green * 587 + blue * 114) / 1000 > 160;

          return (
            <Pressable
              key={color.name}
              style={styles.swatchItem}
              onPress={() => toggleColor(color.name)}
              accessibilityLabel={`Filter by color ${color.name}`}
            >
              <View
                style={[
                  styles.swatchCircleWrap,
                  isSelected && styles.swatchCircleWrapActive,
                ]}
              >
                <View
                  style={[styles.swatchCircle, { backgroundColor: hex }]}
                >
                  {isSelected && (
                    <Text
                      style={[
                        styles.swatchCheck,
                        { color: isLight ? "#111827" : "#ffffff" },
                      ]}
                    >
                      ✓
                    </Text>
                  )}
                </View>
              </View>
              <Text
                style={[
                  styles.swatchLabel,
                  isSelected && styles.swatchLabelActive,
                ]}
                numberOfLines={2}
              >
                {color.name}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};
