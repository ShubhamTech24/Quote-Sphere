import React, { useMemo } from "react";
import { StyleSheet, View, FlatList, Alert } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { RouteProp, useRoute, useNavigation } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { QuoteCard } from "@/components/QuoteCard";
import { EmptyState } from "@/components/EmptyState";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { useFavorites } from "@/contexts/FavoritesContext";
import { useCollections } from "@/contexts/CollectionsContext";
import { Spacing } from "@/constants/theme";
import { getQuotesByIds } from "@/lib/quotes";
import type { Quote } from "@shared/schema";

type CollectionDetailRouteParams = {
  CollectionDetail: {
    collectionId: string;
    isFavorites: boolean;
  };
};

export default function CollectionDetailScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { theme } = useTheme();
  const route =
    useRoute<RouteProp<CollectionDetailRouteParams, "CollectionDetail">>();
  const navigation = useNavigation<any>();
  const { favorites } = useFavorites();
  const { collections, deleteCollection, removeQuoteFromCollection } =
    useCollections();

  const { collectionId, isFavorites } = route.params;

  const collection = useMemo(() => {
    if (isFavorites) {
      return {
        id: "favorites",
        name: "Favorites",
        quoteIds: favorites,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    }
    return collections.find((c) => c.id === collectionId);
  }, [isFavorites, favorites, collections, collectionId]);

  const collectionQuotes = useMemo(() => {
    if (!collection) return [];
    return getQuotesByIds(collection.quoteIds);
  }, [collection]);

  React.useLayoutEffect(() => {
    navigation.setOptions({
      headerTitle: collection?.name || "Collection",
    });
  }, [navigation, collection?.name]);

  const handleQuotePress = (quote: Quote) => {
    navigation.navigate("QuoteDetail", { quoteId: quote.id });
  };

  const handleDeleteCollection = () => {
    if (isFavorites) return;

    Alert.alert(
      "Delete Collection",
      `Are you sure you want to delete "${collection?.name}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            await deleteCollection(collectionId);
            navigation.goBack();
          },
        },
      ]
    );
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
      image={require("../../assets/images/empty-collections.png")}
      title={isFavorites ? "No Favorites Yet" : "No Quotes Yet"}
      description={
        isFavorites
          ? "Start adding quotes to your favorites by tapping the heart icon."
          : "Add quotes to this collection from the quote detail screen."
      }
    />
  );

  if (!collection) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: theme.backgroundRoot, paddingTop: headerHeight },
        ]}
      >
        <ThemedText>Collection not found</ThemedText>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <FlatList
        data={collectionQuotes}
        renderItem={renderQuote}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: insets.bottom + Spacing.xl,
          paddingHorizontal: Spacing.lg,
          flexGrow: 1,
        }}
        scrollIndicatorInsets={{ bottom: insets.bottom }}
        ListEmptyComponent={renderEmpty}
        ListHeaderComponent={
          <View style={styles.header}>
            <ThemedText style={[styles.count, { color: theme.textSecondary }]}>
              {collectionQuotes.length}{" "}
              {collectionQuotes.length === 1 ? "quote" : "quotes"}
            </ThemedText>
          </View>
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    marginBottom: Spacing.lg,
  },
  count: {
    fontSize: 14,
  },
  quoteCard: {
    marginBottom: Spacing.lg,
  },
});
