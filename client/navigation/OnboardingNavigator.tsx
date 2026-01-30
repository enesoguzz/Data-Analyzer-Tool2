import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import WelcomeScreen from "@/screens/WelcomeScreen";
import GradeSelectionScreen from "@/screens/GradeSelectionScreen";
import { useScreenOptions } from "@/hooks/useScreenOptions";

export type OnboardingStackParamList = {
  Welcome: undefined;
  GradeSelection: undefined;
};

const Stack = createNativeStackNavigator<OnboardingStackParamList>();

export default function OnboardingNavigator() {
  const screenOptions = useScreenOptions();

  return (
    <Stack.Navigator screenOptions={{ ...screenOptions, headerShown: false }}>
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="GradeSelection" component={GradeSelectionScreen} />
    </Stack.Navigator>
  );
}
