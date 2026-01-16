import React, { useEffect } from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  interpolate,
} from "react-native-reanimated";

import { useTheme } from "@/hooks/useTheme";
import { BorderRadius, Spacing } from "@/constants/theme";

interface SkeletonLoaderProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
}

export function SkeletonLoader({
  width = "100%",
  height = 20,
  borderRadius = BorderRadius.sm,
  style,
}: SkeletonLoaderProps) {
  const { theme, isDark } = useTheme();
  const shimmer = useSharedValue(0);

  useEffect(() => {
    shimmer.value = withRepeat(withTiming(1, { duration: 1500 }), -1, false);
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(shimmer.value, [0, 0.5, 1], [0.3, 0.6, 0.3]);
    return { opacity };
  });

  return (
    <Animated.View
      style={[
        {
          width: width as any,
          height,
          borderRadius,
          backgroundColor: isDark
            ? "rgba(255, 255, 255, 0.1)"
            : "rgba(0, 0, 0, 0.08)",
        },
        animatedStyle,
        style,
      ]}
    />
  );
}

export function QuoteCardSkeleton() {
  const { theme, isDark } = useTheme();

  return (
    <View
      style={[
        styles.quoteCard,
        {
          backgroundColor: isDark
            ? "rgba(255, 255, 255, 0.05)"
            : "rgba(0, 0, 0, 0.03)",
          borderColor: isDark
            ? "rgba(255, 255, 255, 0.1)"
            : "rgba(0, 0, 0, 0.05)",
        },
      ]}
    >
      <View style={styles.header}>
        <SkeletonLoader width={80} height={24} borderRadius={12} />
        <SkeletonLoader width={24} height={24} borderRadius={12} />
      </View>
      <View style={styles.content}>
        <SkeletonLoader width="100%" height={20} />
        <SkeletonLoader width="90%" height={20} />
        <SkeletonLoader width="80%" height={20} />
      </View>
      <View style={styles.footer}>
        <SkeletonLoader width={100} height={16} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  quoteCard: {
    padding: Spacing["2xl"],
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    marginBottom: Spacing.lg,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: Spacing.lg,
  },
  content: {
    gap: Spacing.sm,
    paddingVertical: Spacing.lg,
  },
  footer: {
    alignItems: "center",
    marginTop: Spacing.lg,
  },
});
