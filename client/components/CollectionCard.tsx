import React from "react";
import { StyleSheet, Pressable, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";
import type { Collection } from "@shared/schema";

interface CollectionCardProps {
  collection: Collection;
  onPress?: () => void;
  isFavorites?: boolean;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function CollectionCard({
  collection,
  onPress,
  isFavorites = false,
}: CollectionCardProps) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.card,
        {
          backgroundColor: theme.backgroundDefault,
          borderColor: theme.border,
        },
        animatedStyle,
      ]}
    >
      <View
        style={[
          styles.iconContainer,
          {
            backgroundColor: isFavorites
              ? "rgba(197, 165, 114, 0.2)"
              : theme.categoryPill,
          },
        ]}
      >
        <Feather
          name={isFavorites ? "heart" : "folder"}
          size={24}
          color={theme.accent}
        />
      </View>
      <ThemedText style={styles.name} numberOfLines={1}>
        {collection.name}
      </ThemedText>
      <ThemedText style={[styles.count, { color: theme.textSecondary }]}>
        {collection.quoteIds.length}{" "}
        {collection.quoteIds.length === 1 ? "quote" : "quotes"}
      </ThemedText>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    alignItems: "center",
    gap: Spacing.sm,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.xs,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  count: {
    fontSize: 12,
  },
});
