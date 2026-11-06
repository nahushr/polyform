import type React from "react";
import { Text, View } from "react-native";
import { StorefrontPressable as Pressable } from "../common/StorefrontPressable";
import type { SortOption } from "../../types/storefront.types";
import type { StorefrontStyles } from "../../styles/common.styles";
import { getConfiguredSortOptions } from "../../api";

type StorefrontToolbarProps = {
  styles: StorefrontStyles;
  total: number;
  sort: SortOption;
  sortOpen: boolean;
  isPhone: boolean;
  activeFilterCount: number;
  showSorting: boolean;
  showFilters: boolean;
  onToggleMobileFilter: () => void;
  onToggleSort: () => void;
  onChooseSort: (option: SortOption) => void;
  allowedSortOptions?: string[];
};

export const StorefrontToolbar = ({
  styles,
  total,
  sort,
  sortOpen,
  isPhone,
  activeFilterCount,
  showSorting,
  showFilters,
  onToggleMobileFilter,
  onToggleSort,
  onChooseSort,
  allowedSortOptions,
}: StorefrontToolbarProps): React.JSX.Element => (
  <View style={styles.toolbar}>
    <View style={styles.titleGroup}>
      <Text style={styles.pageTitle}>All products</Text>
      <Text style={styles.resultText}>
        {total === 1
          ? "1 product available"
          : `${total.toLocaleString()} products available`}
      </Text>
    </View>

    <View style={styles.toolbarControls}>
      {/* Mobile Filters Button */}
      {showFilters && isPhone && (
        <Pressable
          style={styles.mobileFilterButton}
          onPress={onToggleMobileFilter}
          accessibilityLabel="Open filters"
        >
          <Text style={styles.mobileFilterButtonText}>Filters</Text>
          {activeFilterCount > 0 && (
            <View style={styles.filterBadge}>
              <Text style={styles.filterBadgeText}>{activeFilterCount}</Text>
            </View>
          )}
        </Pressable>
      )}

      {/* Sort Menu */}
      {showSorting && (
        <View style={styles.sortBox}>
          <Text style={styles.sortLabel}>Sort by</Text>
          <View style={styles.sortMenuWrap}>
            <Pressable
              style={styles.sortButton}
              onPress={onToggleSort}
              accessibilityLabel="Toggle sort options"
            >
              <Text style={styles.sortButtonText} numberOfLines={1}>
                {sort.label}
              </Text>
              <Text style={styles.chevron}>{sortOpen ? "⌃" : "⌄"}</Text>
            </Pressable>

            {sortOpen && (
              <View style={styles.sortMenu}>
                {getConfiguredSortOptions(allowedSortOptions).map((option) => {
                  const isActive =
                    sort.value === option.value &&
                    sort.direction === option.direction;
                  return (
                    <Pressable
                      key={`${option.value}-${option.direction}`}
                      style={[
                        styles.sortOption,
                        isActive && styles.sortOptionActive,
                      ]}
                      onPress={() => onChooseSort(option)}
                    >
                      <Text
                        style={[
                          styles.sortOptionText,
                          isActive && styles.sortOptionTextActive,
                        ]}
                      >
                        {option.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            )}
          </View>
        </View>
      )}
    </View>
  </View>
);
