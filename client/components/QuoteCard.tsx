import React from "react";
import { StyleSheet, Pressable, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  WithSpringConfig,
} from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { useFavorites } from "@/contexts/FavoritesContext";
import { Spacing, BorderRadius, Fonts, Categories } from "@/constants/theme";
import type { Quote } from "@shared/schema";

interface QuoteCardProps {
  quote: Quote;
  onPress?: () => void;
  size?: "small" | "medium" | "large";
  showCategory?: boolean;
  style?: object;
}

const springConfig: WithSpringConfig = {
  damping: 15,
  mass: 0.3,
  stiffness: 150,
  overshootClamping: true,
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function QuoteCard({
  quote,
  onPress,
  size = "medium",
  showCategory = true,
  style,
}: QuoteCardProps) {
  const { theme, isDark } = useTheme();
  const { isFavorite, toggleFavorite } = useFavorites();
  const scale = useSharedValue(1);
  const heartScale = useSharedValue(1);

  const isQuoteFavorite = isFavorite(quote.id);

  const category = Categories.find((c) => c.id === quote.category);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const heartAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: heartScale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98, springConfig);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, springConfig);
  };

  const handleFavoritePress = async () => {
    heartScale.value = withSpring(1.3, springConfig);
    await toggleFavorite(quote.id);
    heartScale.value = withSpring(1, springConfig);
  };

  const getFontSize = () => {
    switch (size) {
      case "small":
        return 18;
      case "large":
        return 28;
      default:
        return 22;
    }
  };

  const getLineHeight = () => {
    switch (size) {
      case "small":
        return 28;
      case "large":
        return 42;
      default:
        return 34;
    }
  };

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[animatedStyle, style]}
    >
      <LinearGradient
        colors={
          isDark
            ? ["rgba(197, 165, 114, 0.15)", "rgba(31, 31, 46, 0.95)"]
            : ["rgba(197, 165, 114, 0.2)", "rgba(255, 255, 255, 0.95)"]
        }
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.card,
          {
            borderColor: isDark
              ? "rgba(197, 165, 114, 0.3)"
              : "rgba(197, 165, 114, 0.4)",
          },
        ]}
      >
        <View style={styles.header}>
          {showCategory && category ? (
            <View
              style={[
                styles.categoryPill,
                { backgroundColor: theme.categoryPill },
              ]}
            >
              <Feather
                name={category.icon as any}
                size={12}
                color={theme.categoryPillText}
              />
              <ThemedText
                style={[
                  styles.categoryText,
                  { color: theme.categoryPillText },
                ]}
              >
                {category.label}
              </ThemedText>
            </View>
          ) : null}
          <Animated.View style={heartAnimatedStyle}>
            <Pressable
              onPress={handleFavoritePress}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Feather
                name={isQuoteFavorite ? "heart" : "heart"}
                size={24}
                color={isQuoteFavorite ? theme.accent : theme.textSecondary}
                style={{ opacity: isQuoteFavorite ? 1 : 0.6 }}
              />
            </Pressable>
          </Animated.View>
        </View>

        <View style={styles.quoteContainer}>
          <ThemedText
            style={[
              styles.quoteText,
              {
                fontFamily: Fonts?.serif || "serif",
                fontSize: getFontSize(),
                lineHeight: getLineHeight(),
              },
            ]}
          >
            "{quote.text}"
          </ThemedText>
        </View>

        <View style={styles.footer}>
          <View style={styles.authorContainer}>
            <View
              style={[styles.authorLine, { backgroundColor: theme.accent }]}
            />
            <ThemedText
              style={[styles.authorText, { color: theme.textSecondary }]}
            >
              {quote.author}
            </ThemedText>
          </View>
        </View>
      </LinearGradient>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.xl,
    padding: Spacing["2xl"],
    borderWidth: 1,
    minHeight: 200,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  categoryPill: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    gap: Spacing.xs,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: "600",
  },
  quoteContainer: {
    flex: 1,
    justifyContent: "center",
    paddingVertical: Spacing.lg,
  },
  quoteText: {
    textAlign: "center",
    fontWeight: "500",
  },
  footer: {
    marginTop: Spacing.lg,
  },
  authorContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
  },
  authorLine: {
    width: 24,
    height: 2,
    borderRadius: 1,
  },
  authorText: {
    fontSize: 14,
    fontWeight: "500",
  },
});
