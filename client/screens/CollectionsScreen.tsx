import React, { useMemo } from "react";
import { StyleSheet, View, FlatList, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { CollectionCard } from "@/components/CollectionCard";
import { EmptyState } from "@/components/EmptyState";
import { useTheme } from "@/hooks/useTheme";
import { useFavorites } from "@/contexts/FavoritesContext";
import { useCollections } from "@/contexts/CollectionsContext";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";
import type { Collection } from "@shared/schema";

export default function CollectionsScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();
  const navigation = useNavigation<any>();
  const { favorites } = useFavorites();
  const { collections } = useCollections();

  const favoritesCollection: Collection = useMemo(
    () => ({
      id: "favorites",
      name: "Favorites",
      quoteIds: favorites,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }),
    [favorites]
  );

  const handleCollectionPress = (collection: Collection, isFavorites: boolean) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigation.navigate("CollectionDetail", {
      collectionId: collection.id,
      isFavorites,
    });
  };

  const handleCreateCollection = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    navigation.navigate("CreateCollection");
  };

  const renderCollection = ({
    item,
    index,
  }: {
    item: Collection;
    index: number;
  }) => (
    <View style={styles.collectionItem}>
      <CollectionCard
        collection={item}
        onPress={() => handleCollectionPress(item, false)}
      />
    </View>
  );

  const renderHeader = () => (
    <View style={styles.headerSection}>
      <ThemedText style={styles.sectionTitle}>Favorites</ThemedText>
      <Pressable
        onPress={() => handleCollectionPress(favoritesCollection, true)}
        style={[styles.favoritesCard, { backgroundColor: theme.backgroundDefault }]}
      >
        <View
          style={[
            styles.favoritesIconContainer,
            { backgroundColor: "rgba(197, 165, 114, 0.2)" },
          ]}
        >
          <Feather name="heart" size={32} color={theme.accent} />
        </View>
        <View style={styles.favoritesInfo}>
          <ThemedText style={styles.favoritesTitle}>
            Your Favorites
          </ThemedText>
          <ThemedText style={[styles.favoritesCount, { color: theme.textSecondary }]}>
            {favorites.length} {favorites.length === 1 ? "quote" : "quotes"} saved
          </ThemedText>
        </View>
        <Feather name="chevron-right" size={24} color={theme.textSecondary} />
      </Pressable>

      <View style={styles.collectionsHeader}>
        <ThemedText style={styles.sectionTitle}>Collections</ThemedText>
      </View>
    </View>
  );

  const renderEmpty = () => (
    <EmptyState
      image={require("../../assets/images/empty-collections.png")}
      title="No Collections Yet"
      description="Create collections to organize your favorite quotes by theme or mood."
    />
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <FlatList
        data={collections}
        renderItem={renderCollection}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={{
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: tabBarHeight + Spacing["6xl"],
          paddingHorizontal: Spacing.lg,
          flexGrow: 1,
        }}
        columnWrapperStyle={styles.row}
        scrollIndicatorInsets={{ bottom: insets.bottom }}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
      />

      <Pressable
        onPress={handleCreateCollection}
        style={[
          styles.fab,
          {
            backgroundColor: theme.accent,
            bottom: tabBarHeight + Spacing.xl,
          },
          Shadows.fab,
        ]}
      >
        <Feather name="plus" size={24} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerSection: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: Spacing.lg,
  },
  favoritesCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing["2xl"],
  },
  favoritesIconContainer: {
    width: 64,
    height: 64,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.lg,
  },
  favoritesInfo: {
    flex: 1,
  },
  favoritesTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: Spacing.xs,
  },
  favoritesCount: {
    fontSize: 14,
  },
  collectionsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  row: {
    gap: Spacing.lg,
  },
  collectionItem: {
    flex: 1,
    maxWidth: "50%",
    marginBottom: Spacing.lg,
  },
  fab: {
    position: "absolute",
    right: Spacing.xl,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
});
