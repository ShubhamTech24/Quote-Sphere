import React, { useState, useRef, useMemo } from "react";
import {
  StyleSheet,
  View,
  Pressable,
  Share,
  Alert,
  Platform,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { RouteProp, useRoute } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import * as MediaLibrary from "expo-media-library";
import ViewShot from "react-native-view-shot";

import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useTheme } from "@/hooks/useTheme";
import { useFavorites } from "@/contexts/FavoritesContext";
import { useCollections } from "@/contexts/CollectionsContext";
import { Spacing, BorderRadius, Fonts, Categories } from "@/constants/theme";
import { getQuoteById } from "@/lib/quotes";

type QuoteDetailRouteParams = {
  QuoteDetail: {
    quoteId: string;
  };
};

const cardStyles = [
  { id: "warm", label: "Warm", colors: ["#C5A572", "#F8F0E0"] },
  { id: "minimal", label: "Minimal", colors: ["#FFFFFF", "#F5F5F5"] },
  { id: "bold", label: "Bold", colors: ["#1A1A2E", "#2A2A4E"] },
];

export default function QuoteDetailScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { theme, isDark } = useTheme();
  const route = useRoute<RouteProp<QuoteDetailRouteParams, "QuoteDetail">>();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { collections, addQuoteToCollection } = useCollections();
  const viewShotRef = useRef<ViewShot>(null);

  const { quoteId } = route.params;
  const quote = getQuoteById(quoteId);

  const [selectedStyle, setSelectedStyle] = useState(cardStyles[0].id);
  const [showCollectionPicker, setShowCollectionPicker] = useState(false);

  const category = useMemo(
    () => Categories.find((c) => c.id === quote?.category),
    [quote?.category]
  );

  const currentStyle = useMemo(
    () => cardStyles.find((s) => s.id === selectedStyle) || cardStyles[0],
    [selectedStyle]
  );

  const isQuoteFavorite = quote ? isFavorite(quote.id) : false;
  const isTextDark = selectedStyle !== "bold";

  const handleShare = async () => {
    if (!quote) return;

    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      await Share.share({
        message: `"${quote.text}"\n\n— ${quote.author}\n\nShared via Quotify`,
      });
    } catch (error) {
      console.error("Share failed:", error);
    }
  };

  const handleSaveImage = async () => {
    if (!viewShotRef.current) return;

    try {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission Required",
          "Please allow access to save images to your device."
        );
        return;
      }

      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

      const uri = await viewShotRef.current.capture?.();
      if (uri) {
        await MediaLibrary.saveToLibraryAsync(uri);
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        Alert.alert("Saved", "Quote card saved to your photos.");
      }
    } catch (error) {
      console.error("Save image failed:", error);
      Alert.alert("Error", "Failed to save image. Please try again.");
    }
  };

  const handleFavorite = async () => {
    if (!quote) return;
    await toggleFavorite(quote.id);
  };

  const handleAddToCollection = (collectionId: string) => {
    if (!quote) return;
    addQuoteToCollection(collectionId, quote.id);
    setShowCollectionPicker(false);
  };

  if (!quote) {
    return (
      <ThemedView style={[styles.container, { paddingTop: headerHeight }]}>
        <ThemedText>Quote not found</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView
      style={[
        styles.container,
        {
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: insets.bottom + Spacing.xl,
        },
      ]}
    >
      <ViewShot
        ref={viewShotRef}
        options={{ format: "png", quality: 1 }}
        style={styles.cardWrapper}
      >
        <LinearGradient
          colors={currentStyle.colors as [string, string]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.quoteCard}
        >
          {category ? (
            <View
              style={[
                styles.categoryPill,
                {
                  backgroundColor: isTextDark
                    ? "rgba(26, 26, 46, 0.1)"
                    : "rgba(255, 255, 255, 0.2)",
                },
              ]}
            >
              <Feather
                name={category.icon as any}
                size={12}
                color={isTextDark ? "#1A1A2E" : "#FFFFFF"}
              />
              <ThemedText
                style={[
                  styles.categoryText,
                  { color: isTextDark ? "#1A1A2E" : "#FFFFFF" },
                ]}
              >
                {category.label}
              </ThemedText>
            </View>
          ) : null}

          <ThemedText
            style={[
              styles.quoteText,
              {
                fontFamily: Fonts?.serif || "serif",
                color: isTextDark ? "#1A1A2E" : "#FFFFFF",
              },
            ]}
          >
            "{quote.text}"
          </ThemedText>

          <View style={styles.authorContainer}>
            <View
              style={[
                styles.authorLine,
                { backgroundColor: isTextDark ? "#C5A572" : "#C5A572" },
              ]}
            />
            <ThemedText
              style={[
                styles.authorText,
                { color: isTextDark ? "#6B6B7A" : "rgba(255, 255, 255, 0.7)" },
              ]}
            >
              {quote.author}
            </ThemedText>
          </View>
        </LinearGradient>
      </ViewShot>

      <View style={styles.styleSelector}>
        <ThemedText style={[styles.styleSelectorLabel, { color: theme.textSecondary }]}>
          Card Style
        </ThemedText>
        <View style={styles.styleOptions}>
          {cardStyles.map((style) => (
            <Pressable
              key={style.id}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setSelectedStyle(style.id);
              }}
              style={[
                styles.styleOption,
                {
                  borderColor:
                    selectedStyle === style.id ? theme.accent : theme.border,
                  borderWidth: selectedStyle === style.id ? 2 : 1,
                },
              ]}
            >
              <LinearGradient
                colors={style.colors as [string, string]}
                style={styles.stylePreview}
              />
              <ThemedText
                style={[
                  styles.styleLabel,
                  {
                    color:
                      selectedStyle === style.id
                        ? theme.accent
                        : theme.textSecondary,
                  },
                ]}
              >
                {style.label}
              </ThemedText>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.actions}>
        <Pressable
          onPress={handleFavorite}
          style={[
            styles.actionButton,
            {
              backgroundColor: isQuoteFavorite
                ? "rgba(197, 165, 114, 0.2)"
                : theme.backgroundDefault,
            },
          ]}
        >
          <Feather
            name="heart"
            size={20}
            color={isQuoteFavorite ? theme.accent : theme.textSecondary}
          />
        </Pressable>

        <Pressable
          onPress={handleSaveImage}
          style={[
            styles.actionButton,
            { backgroundColor: theme.backgroundDefault },
          ]}
        >
          <Feather name="download" size={20} color={theme.accent} />
        </Pressable>

        <Pressable
          onPress={handleShare}
          style={[styles.shareButton, { backgroundColor: theme.accent }]}
        >
          <Feather name="share-2" size={20} color="#FFFFFF" />
          <ThemedText style={styles.shareLabel}>Share</ThemedText>
        </Pressable>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
  },
  cardWrapper: {
    flex: 1,
    justifyContent: "center",
  },
  quoteCard: {
    borderRadius: BorderRadius["2xl"],
    padding: Spacing["3xl"],
    alignItems: "center",
  },
  categoryPill: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    gap: Spacing.xs,
    marginBottom: Spacing["2xl"],
  },
  categoryText: {
    fontSize: 12,
    fontWeight: "600",
  },
  quoteText: {
    fontSize: 24,
    lineHeight: 38,
    textAlign: "center",
    fontWeight: "500",
    marginBottom: Spacing["2xl"],
  },
  authorContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  authorLine: {
    width: 32,
    height: 2,
    borderRadius: 1,
  },
  authorText: {
    fontSize: 16,
    fontWeight: "500",
  },
  styleSelector: {
    marginTop: Spacing["2xl"],
    marginBottom: Spacing.lg,
  },
  styleSelectorLabel: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: Spacing.md,
    textAlign: "center",
  },
  styleOptions: {
    flexDirection: "row",
    justifyContent: "center",
    gap: Spacing.lg,
  },
  styleOption: {
    alignItems: "center",
    gap: Spacing.xs,
    padding: Spacing.sm,
    borderRadius: BorderRadius.md,
  },
  stylePreview: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.sm,
  },
  styleLabel: {
    fontSize: 12,
    fontWeight: "600",
  },
  actions: {
    flexDirection: "row",
    justifyContent: "center",
    gap: Spacing.md,
    marginTop: Spacing.lg,
  },
  actionButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  shareButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing["2xl"],
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.full,
    gap: Spacing.sm,
  },
  shareLabel: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
