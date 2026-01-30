import React, { useState } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Animated, { FadeInUp } from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { GradeButton } from "@/components/GradeButton";
import { useTheme } from "@/hooks/useTheme";
import { useApp } from "@/contexts/AppContext";
import { Spacing } from "@/constants/theme";
import { OnboardingStackParamList } from "@/navigation/OnboardingNavigator";

type Props = {
  navigation: NativeStackNavigationProp<OnboardingStackParamList, "GradeSelection">;
};

const grades = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export default function GradeSelectionScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const { setGrade } = useApp();
  const [selectedGrade, setSelectedGrade] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    if (selectedGrade === null) return;
    setLoading(true);
    await setGrade(selectedGrade);
    setLoading(false);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + Spacing["3xl"],
            paddingBottom: Spacing["4xl"],
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View entering={FadeInUp.delay(100).springify()}>
          <ThemedText type="h1" style={styles.title}>
            Sınıfını Seç
          </ThemedText>
          <ThemedText type="body" style={[styles.description, { color: theme.textSecondary }]}>
            Sınıfına uygun dersleri ve konuları görmek için aşağıdan seç.
          </ThemedText>
        </Animated.View>

        <View style={styles.gradesContainer}>
          {grades.map((grade, index) => (
            <Animated.View
              key={grade}
              entering={FadeInUp.delay(150 + index * 50).springify()}
              style={styles.gradeWrapper}
            >
              <GradeButton
                grade={grade}
                isSelected={selectedGrade === grade}
                onPress={() => setSelectedGrade(grade)}
              />
            </Animated.View>
          ))}
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.xl }]}>
        <Button
          onPress={handleContinue}
          disabled={selectedGrade === null}
          loading={loading}
        >
          Devam Et
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.xl,
  },
  title: {
    textAlign: "center",
    marginBottom: Spacing.sm,
  },
  description: {
    textAlign: "center",
    marginBottom: Spacing["2xl"],
  },
  gradesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  gradeWrapper: {
    width: "33.33%",
    paddingHorizontal: Spacing.xs,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: "rgba(0,0,0,0.05)",
  },
});
