import React, { useState, useCallback, useMemo } from "react";
import {
  StyleSheet,
  View,
  FlatList,
  RefreshControl,
  Dimensions,
  Pressable,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { QuoteCard } from "@/components/QuoteCard";
import { CategoryPill } from "@/components/CategoryPill";
import { EmptyState } from "@/components/EmptyState";
import { QuoteCardSkeleton } from "@/components/SkeletonLoader";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, Categories, type CategoryId } from "@/constants/theme";
import { quotes, searchQuotes, getQuotesByCategory } from "@/lib/quotes";
import type { Quote } from "@shared/schema";

const { height: screenHeight } = Dimensions.get("window");

export default function DiscoverScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();
  const navigation = useNavigation<any>();

  const [selectedCategory, setSelectedCategory] = useState<CategoryId | null>(
    null
  );
  const [refreshing, setRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const filteredQuotes = useMemo(() => {
    if (selectedCategory) {
      return getQuotesByCategory(selectedCategory);
    }
    return quotes;
  }, [selectedCategory]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setRefreshing(false);
  }, []);

  const handleCategoryPress = (categoryId: CategoryId) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedCategory(selectedCategory === categoryId ? null : categoryId);
  };

  const handleQuotePress = (quote: Quote) => {
    navigation.navigate("QuoteDetail", { quoteId: quote.id });
  };

  const handleSearchPress = () => {
    navigation.navigate("Search");
  };

  const renderQuote = ({ item, index }: { item: Quote; index: number }) => (
    <QuoteCard
      quote={item}
      onPress={() => handleQuotePress(item)}
      size="medium"
      style={styles.quoteCard}
    />
  );

  const renderHeader = () => (
    <View style={styles.categoriesContainer}>
      <FlatList
        data={Categories}
        renderItem={({ item }) => (
          <CategoryPill
            id={item.id}
            label={item.label}
            icon={item.icon}
            isSelected={selectedCategory === item.id}
            onPress={() => handleCategoryPress(item.id)}
          />
        )}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesList}
      />
    </View>
  );

  const renderEmpty = () => (
    <EmptyState
      image={require("../../assets/images/empty-discover.png")}
      title="No Quotes Found"
      description="Try selecting a different category or clear your filters."
    />
  );

  if (isLoading) {
    return (
      <View
        style={[
          styles.container,
          {
            backgroundColor: theme.backgroundRoot,
            paddingTop: headerHeight + Spacing.xl,
          },
        ]}
      >
        {[1, 2, 3].map((i) => (
          <QuoteCardSkeleton key={i} />
        ))}
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <FlatList
        data={filteredQuotes}
        renderItem={renderQuote}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: tabBarHeight + Spacing["6xl"],
          paddingHorizontal: Spacing.lg,
          flexGrow: 1,
        }}
        scrollIndicatorInsets={{ bottom: insets.bottom }}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={theme.accent}
            progressViewOffset={headerHeight}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  categoriesContainer: {
    marginBottom: Spacing.xl,
    marginHorizontal: -Spacing.lg,
  },
  categoriesList: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  quoteCard: {
    marginBottom: Spacing.lg,
  },
});
