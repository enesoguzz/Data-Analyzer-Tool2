import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { HeaderButton } from "@react-navigation/elements";
import { Alert } from "react-native";

import OnboardingNavigator from "@/navigation/OnboardingNavigator";
import MainTabNavigator from "@/navigation/MainTabNavigator";
import TopicSlidesScreen from "@/screens/TopicSlidesScreen";
import PracticeScreen from "@/screens/PracticeScreen";
import ResultsScreen from "@/screens/ResultsScreen";
import { useScreenOptions } from "@/hooks/useScreenOptions";
import { useApp } from "@/contexts/AppContext";
import { useTheme } from "@/hooks/useTheme";

export type RootStackParamList = {
  Onboarding: undefined;
  Main: undefined;
  TopicSlides: { unitId: string; subjectId: string };
  Practice: { unitId: string; subjectId: string };
  Results: {
    unitId: string;
    subjectId: string;
    correctCount: number;
    totalQuestions: number;
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootStackNavigator() {
  const screenOptions = useScreenOptions();
  const { isOnboarded, isLoading } = useApp();
  const { theme } = useTheme();

  if (isLoading) {
    return null;
  }

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      {isOnboarded ? (
        <>
          <Stack.Screen
            name="Main"
            component={MainTabNavigator}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="TopicSlides"
            component={TopicSlidesScreen}
            options={({ navigation }) => ({
              headerTitle: "Konu Anlatımı",
              presentation: "modal",
              headerRight: () => (
                <HeaderButton
                  onPress={() => {
                    Alert.alert(
                      "Dersten Çık",
                      "İlerleme kaydedilmeyecek. Çıkmak istediğine emin misin?",
                      [
                        { text: "İptal", style: "cancel" },
                        {
                          text: "Çık",
                          style: "destructive",
                          onPress: () => navigation.goBack(),
                        },
                      ]
                    );
                  }}
                >
                  <Feather name="x" size={24} color={theme.text} />
                </HeaderButton>
              ),
            })}
          />
          <Stack.Screen
            name="Practice"
            component={PracticeScreen}
            options={({ navigation }) => ({
              headerTitle: "Alıştırma",
              presentation: "modal",
              gestureEnabled: false,
              headerLeft: () => null,
              headerRight: () => (
                <HeaderButton
                  onPress={() => {
                    Alert.alert(
                      "Alıştırmadan Çık",
                      "İlerleme kaydedilmeyecek. Çıkmak istediğine emin misin?",
                      [
                        { text: "İptal", style: "cancel" },
                        {
                          text: "Çık",
                          style: "destructive",
                          onPress: () => {
                            navigation.popToTop();
                            navigation.navigate("Main");
                          },
                        },
                      ]
                    );
                  }}
                >
                  <Feather name="x" size={24} color={theme.text} />
                </HeaderButton>
              ),
            })}
          />
          <Stack.Screen
            name="Results"
            component={ResultsScreen}
            options={{
              headerTitle: "Sonuçlar",
              presentation: "modal",
              gestureEnabled: false,
              headerLeft: () => null,
              headerShown: false,
            }}
          />
        </>
      ) : (
        <Stack.Screen
          name="Onboarding"
          component={OnboardingNavigator}
          options={{ headerShown: false }}
        />
      )}
    </Stack.Navigator>
  );
}
