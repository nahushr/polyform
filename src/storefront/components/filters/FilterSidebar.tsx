import type React from "react";
import { Text, View } from "react-native";
import { StorefrontFilterCard } from "@simplishelf/opscards/storefront";
import { StorefrontPressable as Pressable } from "../common/StorefrontPressable";
import { StorefrontTextInput } from "../common/StorefrontTextInput";
import type { FilterForm } from "../../types/storefront.types";
import type { StorefrontStyles } from "../../styles/common.styles";
import { MultiSelectDropdown } from "./MultiSelectDropdown";
import { ColorSwatchFilter } from "./ColorSwatchFilter";

type FilterSidebarProps = {
  styles: StorefrontStyles;
  form: FilterForm;
  onApply: () => void;
  onClear: () => void;
  allowedFilters?: string[];
};

export const FilterSidebar = ({
  styles,
  form,
  onApply,
  onClear,
  allowedFilters,
}: FilterSidebarProps): React.JSX.Element => (
  <FilterSidebarContent
    styles={styles}
    form={form}
    onApply={onApply}
    onClear={onClear}
    allowedFilters={allowedFilters}
  />
);

const FilterSidebarContent = ({
  styles,
  form,
  onApply,
  onClear,
  allowedFilters,
}: FilterSidebarProps): React.JSX.Element => {
  const allow = (...keys: string[]): boolean =>
    allowedFilters == null || keys.some((key) => allowedFilters.includes(key));

  return (
    <StorefrontFilterCard
      style={[styles.sidebar, styles.sidebarContent]}
    >
        <View style={styles.filterHeadingRow}>
          <Text style={styles.filterHeading}>Filters</Text>
        </View>
        <Text style={styles.filterHint}>
          Narrow down products by brand, price, condition, or color.
        </Text>

        {/* Keyword search */}
        {allow("productDetails", "title") && (
          <View style={styles.filterField}>
            <Text style={styles.filterLabel}>Search keyword</Text>
            <StorefrontTextInput
              value={form.search}
              onChangeText={form.setSearch}
              placeholder="Title, model, or keywords…"
              placeholderTextColor="#8a94a6"
              style={styles.input}
            />
          </View>
        )}

        {/* Category */}
        {allow("categoryId", "productDetails") && (
          <View style={styles.filterField}>
            <Text style={styles.filterLabel}>Category</Text>
            <StorefrontTextInput
              value={form.category}
              onChangeText={form.setCategory}
              placeholder="e.g. Shoes, Tops, Apparel…"
              placeholderTextColor="#8a94a6"
              style={styles.input}
            />
          </View>
        )}

        {/* Multiselect Brand Dropdown */}
        {allow("brand") && (
          <MultiSelectDropdown
            styles={styles}
            label="Brand"
            options={form.availableBrands}
            selected={form.selectedBrands}
            onChange={form.setSelectedBrands}
            placeholder="All Brands"
          />
        )}

        {/* Multiselect Condition Dropdown */}
        {allow("condition") && (
          <MultiSelectDropdown
            styles={styles}
            label="Condition"
            options={form.availableConditions}
            selected={form.selectedConditions}
            onChange={form.setSelectedConditions}
            placeholder="All Conditions"
          />
        )}

        {/* Amazon-style Color Swatches */}
        {allow("color", "colorLabel") && (
          <ColorSwatchFilter
            styles={styles}
            availableColors={form.availableColors}
            selectedColors={form.selectedColors}
            onChange={form.setSelectedColors}
          />
        )}

        {allow("sizeLabel") && (
          <MultiSelectDropdown
            styles={styles}
            label="Size / variant"
            options={form.availableSizes}
            selected={form.selectedSizes}
            onChange={form.setSelectedSizes}
            placeholder="All sizes"
          />
        )}

        {/* Price Range */}
        {allow("price") && (
          <View style={styles.rangeField}>
            <Text style={styles.filterLabel}>Price range</Text>
            <View style={styles.twoInputs}>
              <View style={styles.half}>
                <StorefrontTextInput
                  value={form.minPrice}
                  onChangeText={form.setMinPrice}
                  placeholder="Min $"
                  placeholderTextColor="#8a94a6"
                  style={styles.input}
                  keyboardType="numeric"
                />
              </View>
              <View style={styles.half}>
                <StorefrontTextInput
                  value={form.maxPrice}
                  onChangeText={form.setMaxPrice}
                  placeholder="Max $"
                  placeholderTextColor="#8a94a6"
                  style={styles.input}
                  keyboardType="numeric"
                />
              </View>
            </View>
          </View>
        )}

        {/* Discount Range */}
        {allow("discount") && (
          <View style={styles.rangeField}>
            <Text style={styles.filterLabel}>Discount</Text>
            <View style={styles.twoInputs}>
              <View style={styles.half}>
                <StorefrontTextInput
                  value={form.minDiscount}
                  onChangeText={form.setMinDiscount}
                  placeholder="Min discount"
                  placeholderTextColor="#8a94a6"
                  style={styles.input}
                  keyboardType="numeric"
                />
              </View>
              <View style={styles.half}>
                <StorefrontTextInput
                  value={form.maxDiscount}
                  onChangeText={form.setMaxDiscount}
                  placeholder="Max discount"
                  placeholderTextColor="#8a94a6"
                  style={styles.input}
                  keyboardType="numeric"
                />
              </View>
            </View>
          </View>
        )}

        {/* Unified Dimensions Filter */}
        {allow("dimensions", "length") && (
          <View style={styles.filterField}>
            <Text style={styles.filterLabel}>Max dimension (cm)</Text>
              <StorefrontTextInput
              value={form.maxDimension}
              onChangeText={form.setMaxDimension}
              placeholder="e.g. 50"
              placeholderTextColor="#8a94a6"
              style={styles.input}
              keyboardType="numeric"
            />
          </View>
        )}

        {/* Weight Range */}
        {allow("weightKgs") && (
          <View style={styles.rangeField}>
            <Text style={styles.filterLabel}>Weight (kg)</Text>
            <View style={styles.twoInputs}>
              <View style={styles.half}>
                <StorefrontTextInput
                  value={form.minWeight}
                  onChangeText={form.setMinWeight}
                  placeholder="Min kg"
                  placeholderTextColor="#8a94a6"
                  style={styles.input}
                  keyboardType="numeric"
                />
              </View>
              <View style={styles.half}>
                <StorefrontTextInput
                  value={form.maxWeight}
                  onChangeText={form.setMaxWeight}
                  placeholder="Max kg"
                  placeholderTextColor="#8a94a6"
                  style={styles.input}
                  keyboardType="numeric"
                />
              </View>
            </View>
          </View>
        )}

        {/* Hazardous choice */}
        {allow("isHazardous") && (
          <View style={styles.filterField}>
            <Text style={styles.filterLabel}>Hazardous material</Text>
            <View style={styles.choiceRow}>
              <Pressable
                style={[
                  styles.choice,
                  form.isHazardous === null && styles.choiceActive,
                ]}
                onPress={() => form.setIsHazardous(null)}
              >
                <Text
                  style={[
                    styles.choiceText,
                    form.isHazardous === null && styles.choiceTextActive,
                  ]}
                >
                  Any
                </Text>
              </Pressable>
              <Pressable
                style={[
                  styles.choice,
                  form.isHazardous === true && styles.choiceActive,
                ]}
                onPress={() => form.setIsHazardous(true)}
              >
                <Text
                  style={[
                    styles.choiceText,
                    form.isHazardous === true && styles.choiceTextActive,
                  ]}
                >
                  Yes
                </Text>
              </Pressable>
              <Pressable
                style={[
                  styles.choice,
                  form.isHazardous === false && styles.choiceActive,
                ]}
                onPress={() => form.setIsHazardous(false)}
              >
                <Text
                  style={[
                    styles.choiceText,
                    form.isHazardous === false && styles.choiceTextActive,
                  ]}
                >
                  No
                </Text>
              </Pressable>
            </View>
          </View>
        )}

        {/* Actions */}
        <Pressable style={styles.applyButton} onPress={onApply}>
          <Text style={styles.applyText}>Apply filters</Text>
        </Pressable>
        <Pressable style={styles.clearButton} onPress={onClear}>
          <Text style={styles.clearText}>Reset all</Text>
        </Pressable>
    </StorefrontFilterCard>
  );
};
