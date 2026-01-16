import React, { useState, useEffect, useRef, useCallback } from "react";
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
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import ViewShot from "react-native-view-shot";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { useFavorites } from "@/contexts/FavoritesContext";
import { Spacing, BorderRadius, Fonts } from "@/constants/theme";
import { getQuoteById, getDailyQuoteId } from "@/lib/quotes";
import * as storage from "@/lib/storage";
import type { Quote } from "@shared/schema";

export default function DailyScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme, isDark } = useTheme();
  const navigation = useNavigation<any>();
  const { isFavorite, toggleFavorite } = useFavorites();
  const viewShotRef = useRef<ViewShot>(null);

  const [dailyQuote, setDailyQuote] = useState<Quote | null>(null);

  useEffect(() => {
    loadDailyQuote();
  }, []);

  const loadDailyQuote = async () => {
    try {
      const stored = await storage.getDailyQuote();
      const today = new Date().toDateString();

      if (stored && stored.date === today) {
        const quote = getQuoteById(stored.quoteId);
        if (quote) {
          setDailyQuote(quote);
          return;
        }
      }

      const newQuoteId = getDailyQuoteId();
      await storage.setDailyQuote(newQuoteId);
      const quote = getQuoteById(newQuoteId);
      if (quote) {
        setDailyQuote(quote);
      }
    } catch (error) {
      console.error("Failed to load daily quote:", error);
      const fallbackId = getDailyQuoteId();
      const quote = getQuoteById(fallbackId);
      if (quote) {
        setDailyQuote(quote);
      }
    }
  };

  const handleShare = async () => {
    if (!dailyQuote) return;

    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      await Share.share({
        message: `"${dailyQuote.text}"\n\n— ${dailyQuote.author}\n\nShared via Quotify`,
      });
    } catch (error) {
      console.error("Share failed:", error);
    }
  };

  const handleFavorite = async () => {
    if (!dailyQuote) return;
    await toggleFavorite(dailyQuote.id);
  };

  const handleQuotePress = () => {
    if (!dailyQuote) return;
    navigation.navigate("QuoteDetail", { quoteId: dailyQuote.id });
  };

  const formatDate = () => {
    const today = new Date();
    return today.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  };

  if (!dailyQuote) {
    return (
      <View
        style={[styles.container, { backgroundColor: theme.backgroundRoot }]}
      />
    );
  }

  const isQuoteFavorite = isFavorite(dailyQuote.id);

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <View
        style={[
          styles.content,
          {
            paddingTop: headerHeight + Spacing["2xl"],
            paddingBottom: tabBarHeight + Spacing["2xl"],
          },
        ]}
      >
        <View style={styles.dateContainer}>
          <Feather name="sun" size={20} color={theme.accent} />
          <ThemedText style={[styles.dateLabel, { color: theme.textSecondary }]}>
            Quote of the Day
          </ThemedText>
        </View>
        <ThemedText style={[styles.date, { color: theme.textSecondary }]}>
          {formatDate()}
        </ThemedText>

        <ViewShot
          ref={viewShotRef}
          options={{ format: "png", quality: 1 }}
          style={styles.cardWrapper}
        >
          <Pressable onPress={handleQuotePress}>
            <LinearGradient
              colors={
                isDark
                  ? ["rgba(197, 165, 114, 0.2)", "rgba(31, 31, 46, 0.98)"]
                  : ["rgba(197, 165, 114, 0.25)", "rgba(255, 255, 255, 0.98)"]
              }
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[
                styles.quoteCard,
                {
                  borderColor: isDark
                    ? "rgba(197, 165, 114, 0.3)"
                    : "rgba(197, 165, 114, 0.5)",
                },
              ]}
            >
              <View style={styles.quoteIconContainer}>
                <Feather name="message-circle" size={32} color={theme.accent} />
              </View>

              <ThemedText
                style={[
                  styles.quoteText,
                  {
                    fontFamily: Fonts?.serif || "serif",
                  },
                ]}
              >
                "{dailyQuote.text}"
              </ThemedText>

              <View style={styles.authorContainer}>
                <View
                  style={[styles.authorLine, { backgroundColor: theme.accent }]}
                />
                <ThemedText
                  style={[styles.authorText, { color: theme.textSecondary }]}
                >
                  {dailyQuote.author}
                </ThemedText>
              </View>
            </LinearGradient>
          </Pressable>
        </ViewShot>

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
              size={24}
              color={isQuoteFavorite ? theme.accent : theme.textSecondary}
            />
            <ThemedText
              style={[
                styles.actionLabel,
                {
                  color: isQuoteFavorite ? theme.accent : theme.textSecondary,
                },
              ]}
            >
              {isQuoteFavorite ? "Saved" : "Save"}
            </ThemedText>
          </Pressable>

          <Pressable
            onPress={handleShare}
            style={[
              styles.actionButton,
              { backgroundColor: theme.backgroundDefault },
            ]}
          >
            <Feather name="share-2" size={24} color={theme.accent} />
            <ThemedText style={[styles.actionLabel, { color: theme.accent }]}>
              Share
            </ThemedText>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    alignItems: "center",
  },
  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: Spacing.xs,
  },
  dateLabel: {
    fontSize: 14,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  date: {
    fontSize: 16,
    marginBottom: Spacing["3xl"],
  },
  cardWrapper: {
    flex: 1,
    width: "100%",
    justifyContent: "center",
  },
  quoteCard: {
    borderRadius: BorderRadius["2xl"],
    padding: Spacing["3xl"],
    borderWidth: 1,
    alignItems: "center",
  },
  quoteIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "rgba(197, 165, 114, 0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing["2xl"],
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
  actions: {
    flexDirection: "row",
    gap: Spacing.lg,
    marginTop: Spacing["2xl"],
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing["2xl"],
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.full,
    gap: Spacing.sm,
  },
  actionLabel: {
    fontSize: 16,
    fontWeight: "600",
  },
});
