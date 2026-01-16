import React, { useState, useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MainTabNavigator from "@/navigation/MainTabNavigator";
import OnboardingScreen from "@/screens/OnboardingScreen";
import AuthScreen from "@/screens/AuthScreen";
import QuoteDetailScreen from "@/screens/QuoteDetailScreen";
import SearchScreen from "@/screens/SearchScreen";
import CollectionDetailScreen from "@/screens/CollectionDetailScreen";
import CreateCollectionScreen from "@/screens/CreateCollectionScreen";
import { useScreenOptions } from "@/hooks/useScreenOptions";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/hooks/useTheme";
import * as storage from "@/lib/storage";

export type RootStackParamList = {
  Onboarding: undefined;
  Auth: undefined;
  Main: undefined;
  QuoteDetail: { quoteId: string };
  Search: undefined;
  CollectionDetail: { collectionId: string; isFavorites: boolean };
  CreateCollection: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootStackNavigator() {
  const screenOptions = useScreenOptions();
  const { theme } = useTheme();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [onboardingComplete, setOnboardingComplete] = useState<boolean | null>(
    null
  );

  useEffect(() => {
    checkOnboarding();
  }, []);

  const checkOnboarding = async () => {
    const complete = await storage.isOnboardingComplete();
    setOnboardingComplete(complete);
  };

  if (authLoading || onboardingComplete === null) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: theme.backgroundRoot,
        }}
      >
        <ActivityIndicator size="large" color={theme.accent} />
      </View>
    );
  }

  const getInitialRoute = () => {
    if (!onboardingComplete) return "Onboarding";
    if (!isAuthenticated) return "Auth";
    return "Main";
  };

  return (
    <Stack.Navigator
      screenOptions={screenOptions}
      initialRouteName={getInitialRoute()}
    >
      <Stack.Screen
        name="Onboarding"
        component={OnboardingScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Auth"
        component={AuthScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Main"
        component={MainTabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="QuoteDetail"
        component={QuoteDetailScreen}
        options={{
          presentation: "modal",
          headerTitle: "Quote",
        }}
      />
      <Stack.Screen
        name="Search"
        component={SearchScreen}
        options={{
          presentation: "modal",
          headerTitle: "Search",
        }}
      />
      <Stack.Screen
        name="CollectionDetail"
        component={CollectionDetailScreen}
        options={{
          headerTitle: "Collection",
        }}
      />
      <Stack.Screen
        name="CreateCollection"
        component={CreateCollectionScreen}
        options={{
          presentation: "modal",
          headerTitle: "New Collection",
        }}
      />
    </Stack.Navigator>
  );
}
