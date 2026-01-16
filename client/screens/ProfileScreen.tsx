import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  View,
  Pressable,
  Image,
  Alert,
  Switch,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { useTheme } from "@/hooks/useTheme";
import { useAuth } from "@/contexts/AuthContext";
import { useFavorites } from "@/contexts/FavoritesContext";
import { useCollections } from "@/contexts/CollectionsContext";
import { Spacing, BorderRadius } from "@/constants/theme";
import type { UserSettings } from "@shared/schema";
import * as storage from "@/lib/storage";

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme, isDark } = useTheme();
  const navigation = useNavigation<any>();
  const { user, logout } = useAuth();
  const { favorites } = useFavorites();
  const { collections } = useCollections();

  const [settings, setSettings] = useState<UserSettings>({
    theme: "system",
    accentColor: "gold",
    fontSize: "medium",
    notificationsEnabled: false,
  });

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const storedSettings = await storage.getSettings();
    setSettings(storedSettings);
  };

  const updateSettings = async (updates: Partial<UserSettings>) => {
    const newSettings = { ...settings, ...updates };
    setSettings(newSettings);
    await storage.setSettings(newSettings);
  };

  const handleLogout = () => {
    Alert.alert("Log Out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log Out",
        style: "destructive",
        onPress: async () => {
          await Haptics.notificationAsync(
            Haptics.NotificationFeedbackType.Warning
          );
          await logout();
          navigation.reset({
            index: 0,
            routes: [{ name: "Auth" }],
          });
        },
      },
    ]);
  };

  const fontSizeOptions = [
    { label: "Small", value: "small" },
    { label: "Medium", value: "medium" },
    { label: "Large", value: "large" },
  ] as const;

  return (
    <KeyboardAwareScrollViewCompat
      style={[styles.container, { backgroundColor: theme.backgroundRoot }]}
      contentContainerStyle={{
        paddingTop: headerHeight + Spacing.xl,
        paddingBottom: tabBarHeight + Spacing["2xl"],
        paddingHorizontal: Spacing.lg,
      }}
      scrollIndicatorInsets={{ bottom: insets.bottom }}
    >
      <View style={styles.profileHeader}>
        <View
          style={[
            styles.avatarContainer,
            { backgroundColor: theme.backgroundDefault },
          ]}
        >
          <Image
            source={require("../../assets/images/avatar-preset.png")}
            style={styles.avatar}
            resizeMode="cover"
          />
        </View>
        <ThemedText style={styles.name}>{user?.name || "User"}</ThemedText>
        <ThemedText style={[styles.email, { color: theme.textSecondary }]}>
          {user?.email || "user@example.com"}
        </ThemedText>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <ThemedText style={[styles.statValue, { color: theme.accent }]}>
              {favorites.length}
            </ThemedText>
            <ThemedText
              style={[styles.statLabel, { color: theme.textSecondary }]}
            >
              Favorites
            </ThemedText>
          </View>
          <View
            style={[styles.statDivider, { backgroundColor: theme.border }]}
          />
          <View style={styles.statItem}>
            <ThemedText style={[styles.statValue, { color: theme.accent }]}>
              {collections.length}
            </ThemedText>
            <ThemedText
              style={[styles.statLabel, { color: theme.textSecondary }]}
            >
              Collections
            </ThemedText>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <ThemedText style={styles.sectionTitle}>Appearance</ThemedText>

        <View
          style={[
            styles.settingCard,
            { backgroundColor: theme.backgroundDefault },
          ]}
        >
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Feather name="moon" size={20} color={theme.accent} />
              <ThemedText style={styles.settingLabel}>Dark Mode</ThemedText>
            </View>
            <ThemedText style={[styles.settingValue, { color: theme.textSecondary }]}>
              System
            </ThemedText>
          </View>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Feather name="type" size={20} color={theme.accent} />
              <ThemedText style={styles.settingLabel}>Font Size</ThemedText>
            </View>
            <View style={styles.fontSizeOptions}>
              {fontSizeOptions.map((option) => (
                <Pressable
                  key={option.value}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    updateSettings({ fontSize: option.value });
                  }}
                  style={[
                    styles.fontSizeOption,
                    {
                      backgroundColor:
                        settings.fontSize === option.value
                          ? theme.accent
                          : "transparent",
                      borderColor:
                        settings.fontSize === option.value
                          ? theme.accent
                          : theme.border,
                    },
                  ]}
                >
                  <ThemedText
                    style={[
                      styles.fontSizeLabel,
                      {
                        color:
                          settings.fontSize === option.value
                            ? "#FFFFFF"
                            : theme.textSecondary,
                      },
                    ]}
                  >
                    {option.label}
                  </ThemedText>
                </Pressable>
              ))}
            </View>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <ThemedText style={styles.sectionTitle}>Account</ThemedText>

        <View
          style={[
            styles.settingCard,
            { backgroundColor: theme.backgroundDefault },
          ]}
        >
          <Pressable style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Feather name="user" size={20} color={theme.accent} />
              <ThemedText style={styles.settingLabel}>Edit Profile</ThemedText>
            </View>
            <Feather name="chevron-right" size={20} color={theme.textSecondary} />
          </Pressable>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          <Pressable style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Feather name="lock" size={20} color={theme.accent} />
              <ThemedText style={styles.settingLabel}>Change Password</ThemedText>
            </View>
            <Feather name="chevron-right" size={20} color={theme.textSecondary} />
          </Pressable>
        </View>
      </View>

      <View style={styles.section}>
        <ThemedText style={styles.sectionTitle}>About</ThemedText>

        <View
          style={[
            styles.settingCard,
            { backgroundColor: theme.backgroundDefault },
          ]}
        >
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Feather name="info" size={20} color={theme.accent} />
              <ThemedText style={styles.settingLabel}>Version</ThemedText>
            </View>
            <ThemedText style={[styles.settingValue, { color: theme.textSecondary }]}>
              1.0.0
            </ThemedText>
          </View>
        </View>
      </View>

      <Button
        onPress={handleLogout}
        style={[styles.logoutButton, { backgroundColor: theme.error }]}
      >
        Log Out
      </Button>
    </KeyboardAwareScrollViewCompat>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  profileHeader: {
    alignItems: "center",
    marginBottom: Spacing["3xl"],
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    overflow: "hidden",
    marginBottom: Spacing.lg,
  },
  avatar: {
    width: "100%",
    height: "100%",
  },
  name: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: Spacing.xs,
  },
  email: {
    fontSize: 14,
    marginBottom: Spacing["2xl"],
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing["3xl"],
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 28,
    fontWeight: "700",
  },
  statLabel: {
    fontSize: 14,
  },
  statDivider: {
    width: 1,
    height: 40,
  },
  section: {
    marginBottom: Spacing["2xl"],
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: Spacing.md,
    marginLeft: Spacing.xs,
  },
  settingCard: {
    borderRadius: BorderRadius.lg,
    overflow: "hidden",
  },
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: Spacing.lg,
  },
  settingInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  settingLabel: {
    fontSize: 16,
  },
  settingValue: {
    fontSize: 14,
  },
  divider: {
    height: 1,
    marginHorizontal: Spacing.lg,
  },
  fontSizeOptions: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  fontSizeOption: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
  },
  fontSizeLabel: {
    fontSize: 12,
    fontWeight: "600",
  },
  logoutButton: {
    marginTop: Spacing.lg,
  },
});
