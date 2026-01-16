import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import DailyScreen from "@/screens/DailyScreen";
import { useScreenOptions } from "@/hooks/useScreenOptions";

export type DailyStackParamList = {
  Daily: undefined;
};

const Stack = createNativeStackNavigator<DailyStackParamList>();

export default function DailyStackNavigator() {
  const screenOptions = useScreenOptions();

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="Daily"
        component={DailyScreen}
        options={{
          title: "Daily Quote",
        }}
      />
    </Stack.Navigator>
  );
}
