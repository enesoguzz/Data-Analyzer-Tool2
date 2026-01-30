import React, { useEffect } from "react";
import { View, StyleSheet, Image } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import Animated, { FadeIn, FadeInUp, ZoomIn } from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { StatCard } from "@/components/StatCard";
import { useTheme } from "@/hooks/useTheme";
import { useApp } from "@/contexts/AppContext";
import { Spacing, Colors } from "@/constants/theme";
import { subjects } from "@/data/curriculum";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "Results">;
  route: RouteProp<RootStackParamList, "Results">;
};

export default function ResultsScreen({ navigation, route }: Props) {
  const { unitId, subjectId, correctCount, totalQuestions } = route.params;
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { theme } = useTheme();
  const { completeUnit, updateStreak } = useApp();

  const subject = subjects.find((s) => s.id === subjectId);
  const subjectColor = subject
    ? (Colors.light[subject.color as keyof typeof Colors.light] as string)
    : Colors.light.primary;

  const percentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const passed = percentage >= 60;
  const earnedXp = passed ? correctCount * 10 : 0;

  useEffect(() => {
    if (passed) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      completeUnit(unitId, earnedXp);
      updateStreak();
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }
  }, []);

  const handleContinue = () => {
    navigation.popToTop();
    navigation.navigate("Main");
  };

  const handleRetry = () => {
    navigation.replace("Practice", { unitId, subjectId });
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <View style={[styles.content, { paddingTop: headerHeight + Spacing["3xl"] }]}>
        <Animated.View entering={ZoomIn.delay(200).springify()} style={styles.imageContainer}>
          <Image
            source={require("../../assets/images/celebration-complete.png")}
            style={styles.image}
            resizeMode="contain"
          />
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(400).springify()} style={styles.textContainer}>
          <ThemedText
            type="hero"
            style={[styles.title, { color: passed ? Colors.light.accent : subjectColor }]}
          >
            {passed ? "Tebrikler!" : "Tekrar Dene"}
          </ThemedText>
          <ThemedText type="body" style={[styles.description, { color: theme.textSecondary }]}>
            {passed
              ? "Üniteyi başarıyla tamamladın! Yolculuğuna devam edebilirsin."
              : "Bu üniteyi geçmek için en az %60 doğru yapman gerekiyor."}
          </ThemedText>
        </Animated.View>

        <View style={styles.statsRow}>
          <StatCard
            icon="check-circle"
            label="Doğru"
            value={correctCount}
            color={Colors.light.accent}
            index={0}
          />
          <View style={{ width: Spacing.md }} />
          <StatCard
            icon="percent"
            label="Başarı"
            value={`%${percentage}`}
            color={percentage >= 60 ? Colors.light.accent : Colors.light.error}
            index={1}
          />
          <View style={{ width: Spacing.md }} />
          <StatCard
            icon="zap"
            label="XP"
            value={`+${earnedXp}`}
            color={Colors.light.secondary}
            index={2}
          />
        </View>
      </View>

      <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.xl }]}>
        {passed ? (
          <Button onPress={handleContinue}>
            Yola Devam Et
          </Button>
        ) : (
          <View style={styles.buttonGroup}>
            <Button onPress={handleRetry} style={styles.retryButton}>
              Tekrar Dene
            </Button>
            <Button onPress={handleContinue} variant="ghost">
              Ana Sayfaya Dön
            </Button>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    alignItems: "center",
  },
  imageContainer: {
    marginBottom: Spacing.xl,
  },
  image: {
    width: 180,
    height: 180,
  },
  textContainer: {
    alignItems: "center",
    marginBottom: Spacing["2xl"],
  },
  title: {
    textAlign: "center",
    marginBottom: Spacing.sm,
  },
  description: {
    textAlign: "center",
    paddingHorizontal: Spacing.xl,
  },
  statsRow: {
    flexDirection: "row",
    width: "100%",
  },
  footer: {
    paddingHorizontal: Spacing.lg,
  },
  buttonGroup: {
    gap: Spacing.sm,
  },
  retryButton: {
    marginBottom: Spacing.sm,
  },
});
