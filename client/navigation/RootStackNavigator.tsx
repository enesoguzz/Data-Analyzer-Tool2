import React from "react";
import { ActivityIndicator, View, StyleSheet } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { HeaderButton } from "@react-navigation/elements";
import { Alert } from "react-native";

import AuthNavigator from "@/navigation/AuthNavigator";
import MainTabNavigator from "@/navigation/MainTabNavigator";
import TopicSlidesScreen from "@/screens/TopicSlidesScreen";
import PracticeScreen from "@/screens/PracticeScreen";
import ResultsScreen from "@/screens/ResultsScreen";
import { useScreenOptions } from "@/hooks/useScreenOptions";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/hooks/useTheme";
import { Colors } from "@/constants/theme";

export type RootStackParamList = {
  Auth: undefined;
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
  const { user, isLoading } = useAuth();
  const { theme } = useTheme();

  if (isLoading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={Colors.light.primary} />
      </View>
    );
  }

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      {user ? (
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
              headerShown: false,
              presentation: "modal",
              gestureEnabled: false,
            }}
          />
        </>
      ) : (
        <Stack.Screen
          name="Auth"
          component={AuthNavigator}
          options={{ headerShown: false }}
        />
      )}
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
