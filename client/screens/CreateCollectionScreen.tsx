import React, { useState } from "react";
import { StyleSheet, View, Alert } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useNavigation } from "@react-navigation/native";
import * as Haptics from "expo-haptics";

import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { useTheme } from "@/hooks/useTheme";
import { useCollections } from "@/contexts/CollectionsContext";
import { Spacing } from "@/constants/theme";

export default function CreateCollectionScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { theme } = useTheme();
  const navigation = useNavigation<any>();
  const { createCollection } = useCollections();

  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();

  const handleCreate = async () => {
    if (!name.trim()) {
      setError("Please enter a collection name");
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }

    setIsLoading(true);
    try {
      await createCollection(name.trim());
      navigation.goBack();
    } catch (err) {
      Alert.alert("Error", "Failed to create collection. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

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
      <KeyboardAwareScrollViewCompat
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <ThemedText style={styles.title}>Create Collection</ThemedText>
        <ThemedText style={[styles.description, { color: theme.textSecondary }]}>
          Give your collection a name to help you organize your favorite quotes.
        </ThemedText>

        <Input
          label="Collection Name"
          placeholder="e.g., Morning Motivation"
          value={name}
          onChangeText={(text) => {
            setName(text);
            setError(undefined);
          }}
          leftIcon="folder"
          error={error}
          autoFocus
        />

        <Button
          onPress={handleCreate}
          disabled={isLoading}
          style={styles.button}
        >
          {isLoading ? "Creating..." : "Create Collection"}
        </Button>
      </KeyboardAwareScrollViewCompat>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
  },
  content: {
    flexGrow: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: Spacing.sm,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: Spacing["3xl"],
  },
  button: {
    marginTop: Spacing.lg,
  },
});
