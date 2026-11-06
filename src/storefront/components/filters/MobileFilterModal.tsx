import type React from "react";
import {
  Modal,
  ScrollView,
  Text,
  View,
} from "react-native";
import { StorefrontCard } from "@simplishelf/opscards/storefront";
import { StorefrontPressable as Pressable } from "../common/StorefrontPressable";
import { StorefrontTextInput } from "../common/StorefrontTextInput";
import type { FilterForm } from "../../types/storefront.types";
import type { StorefrontStyles } from "../../styles/common.styles";
import { MultiSelectDropdown } from "./MultiSelectDropdown";
import { ColorSwatchFilter } from "./ColorSwatchFilter";

type MobileFilterModalProps = {
  visible: boolean;
  styles: StorefrontStyles;
  form: FilterForm;
  onClose: () => void;
  onApply: () => void;
  onClear: () => void;
  allowedFilters?: string[];
};

export const MobileFilterModal = ({
  visible,
  styles,
  form,
  onClose,
  onApply,
  onClear,
  allowedFilters,
}: MobileFilterModalProps): React.JSX.Element => (
  <MobileFilterModalContent
    visible={visible}
    styles={styles}
    form={form}
    onClose={onClose}
    onApply={onApply}
    onClear={onClear}
    allowedFilters={allowedFilters}
  />
);

const MobileFilterModalContent = ({
  visible,
  styles,
  form,
  onClose,
  onApply,
  onClear,
  allowedFilters,
}: MobileFilterModalProps): React.JSX.Element => {
  const allow = (...keys: string[]): boolean =>
    allowedFilters == null || keys.some((key) => allowedFilters.includes(key));

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.mobileModalBackdrop}>
        <StorefrontCard style={styles.mobileModalCard}>
          <View style={styles.mobileModalHeader}>
            <Text style={styles.mobileModalTitle}>Filter Products</Text>
            <Pressable
              iconButton
              style={styles.mobileModalClose}
              onPress={onClose}
            >
              <Text style={styles.mobileModalCloseText}>✕</Text>
            </Pressable>
          </View>

          <ScrollView
            style={styles.mobileModalBody}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Keyword Search */}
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

            {/* Brand Multiselect */}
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

            {/* Condition Multiselect */}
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

            {/* Unified Dimensions */}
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

            {/* Weight */}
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
          </ScrollView>

          <View style={styles.mobileModalFooter}>
            <Pressable
              style={styles.mobileClearButton}
              onPress={() => {
                onClear();
                onClose();
              }}
            >
              <Text style={styles.mobileClearText}>Reset All</Text>
            </Pressable>
            <Pressable
              style={styles.mobileApplyButton}
              onPress={() => {
                onApply();
                onClose();
              }}
            >
              <Text style={styles.mobileApplyText}>Show Results</Text>
            </Pressable>
          </View>
        </StorefrontCard>
      </View>
    </Modal>
  );
};
