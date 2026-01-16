import React, { useState, useMemo, useCallback } from "react";
import { StyleSheet, View, FlatList, TextInput, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useNavigation } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { QuoteCard } from "@/components/QuoteCard";
import { CategoryPill } from "@/components/CategoryPill";
import { EmptyState } from "@/components/EmptyState";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Categories, type CategoryId } from "@/constants/theme";
import { searchQuotes, getQuotesByCategory, quotes } from "@/lib/quotes";
import type { Quote } from "@shared/schema";

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { theme } = useTheme();
  const navigation = useNavigation<any>();

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | null>(
    null
  );

  const filteredQuotes = useMemo(() => {
    let results = quotes;

    if (selectedCategory) {
      results = getQuotesByCategory(selectedCategory);
    }

    if (query.trim()) {
      const queryLower = query.toLowerCase();
      results = results.filter(
        (q) =>
          q.text.toLowerCase().includes(queryLower) ||
          q.author.toLowerCase().includes(queryLower)
      );
    }

    return results;
  }, [query, selectedCategory]);

  const handleCategoryPress = (categoryId: CategoryId) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedCategory(selectedCategory === categoryId ? null : categoryId);
  };

  const handleQuotePress = (quote: Quote) => {
    navigation.navigate("QuoteDetail", { quoteId: quote.id });
  };

  const clearSearch = () => {
    setQuery("");
    setSelectedCategory(null);
  };

  const renderQuote = ({ item }: { item: Quote }) => (
    <QuoteCard
      quote={item}
      onPress={() => handleQuotePress(item)}
      size="small"
      style={styles.quoteCard}
    />
  );

  const renderEmpty = () => (
    <EmptyState
      title="No Results Found"
      description={
        query
          ? `We couldn't find any quotes matching "${query}"`
          : "Try searching for a quote or author"
      }
    />
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <View
        style={[
          styles.searchContainer,
          {
            paddingTop: headerHeight + Spacing.lg,
            backgroundColor: theme.backgroundRoot,
          },
        ]}
      >
        <View
          style={[
            styles.searchBar,
            { backgroundColor: theme.inputBackground, borderColor: theme.border },
          ]}
        >
          <Feather name="search" size={20} color={theme.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            placeholder="Search quotes or authors..."
            placeholderTextColor={theme.textSecondary}
            value={query}
            onChangeText={setQuery}
            autoFocus
            returnKeyType="search"
          />
          {query ? (
            <Pressable onPress={() => setQuery("")}>
              <Feather name="x" size={20} color={theme.textSecondary} />
            </Pressable>
          ) : null}
        </View>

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

        {query || selectedCategory ? (
          <View style={styles.resultsHeader}>
            <ThemedText style={[styles.resultsCount, { color: theme.textSecondary }]}>
              {filteredQuotes.length}{" "}
              {filteredQuotes.length === 1 ? "result" : "results"}
            </ThemedText>
            <Pressable onPress={clearSearch}>
              <ThemedText style={[styles.clearText, { color: theme.accent }]}>
                Clear
              </ThemedText>
            </Pressable>
          </View>
        ) : null}
      </View>

      <FlatList
        data={filteredQuotes}
        renderItem={renderQuote}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingHorizontal: Spacing.lg,
          paddingBottom: insets.bottom + Spacing.xl,
          flexGrow: 1,
        }}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    height: 48,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    height: "100%",
  },
  categoriesContainer: {
    marginTop: Spacing.lg,
    marginHorizontal: -Spacing.lg,
  },
  categoriesList: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  resultsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: Spacing.lg,
  },
  resultsCount: {
    fontSize: 14,
  },
  clearText: {
    fontSize: 14,
    fontWeight: "600",
  },
  quoteCard: {
    marginBottom: Spacing.lg,
  },
});
