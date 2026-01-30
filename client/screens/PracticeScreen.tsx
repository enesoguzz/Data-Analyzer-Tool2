import React, { useState, useEffect } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import Animated, { FadeIn, FadeInUp } from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { ProgressBar } from "@/components/ProgressBar";
import { AnswerOption } from "@/components/AnswerOption";
import { FeedbackPanel } from "@/components/FeedbackPanel";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows, Colors } from "@/constants/theme";
import { getQuestionsForUnit, Question, subjects } from "@/data/curriculum";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "Practice">;
  route: RouteProp<RootStackParamList, "Practice">;
};

export default function PracticeScreen({ navigation, route }: Props) {
  const { unitId, subjectId } = route.params;
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { theme, isDark } = useTheme();

  const allQuestions = getQuestionsForUnit(unitId);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);

  const subject = subjects.find((s) => s.id === subjectId);
  const subjectColor = subject
    ? (Colors.light[subject.color as keyof typeof Colors.light] as string)
    : Colors.light.primary;

  useEffect(() => {
    const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
    setQuestions(shuffled.slice(0, Math.min(5, shuffled.length)));
  }, []);

  const currentQuestion = questions[currentIndex];
  const progress = questions.length > 0 ? ((currentIndex + 1) / questions.length) * 100 : 0;

  const handleSelectAnswer = (index: number) => {
    if (showResult) return;
    setSelectedAnswer(index);
    setShowResult(true);

    const isCorrect = index === currentQuestion.correctIndex;
    if (isCorrect) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setCorrectCount((prev) => prev + 1);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
  };

  const handleContinue = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      navigation.replace("Results", {
        unitId,
        subjectId,
        correctCount,
        totalQuestions: questions.length,
      });
    }
  };

  if (questions.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
        <View style={[styles.emptyContainer, { paddingTop: headerHeight + Spacing.xl }]}>
          <ThemedText type="h2" style={styles.emptyTitle}>
            Bu ünite için henüz soru yok
          </ThemedText>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <Animated.View
        entering={FadeIn}
        style={[styles.progressContainer, { top: headerHeight + Spacing.sm }]}
      >
        <ProgressBar progress={progress} height={6} fillColor={subjectColor} />
      </Animated.View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.content,
          { paddingTop: headerHeight + Spacing["3xl"] },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          entering={FadeInUp.springify()}
          key={currentQuestion.id}
        >
          <View style={[styles.questionNumber, { backgroundColor: `${subjectColor}20` }]}>
            <ThemedText type="button" style={{ color: subjectColor }}>
              Soru {currentIndex + 1} / {questions.length}
            </ThemedText>
          </View>

          <View
            style={[
              styles.questionCard,
              { backgroundColor: isDark ? "#2A2C2E" : "#FFFFFF" },
              Shadows.card,
            ]}
          >
            <ThemedText type="h3" style={styles.questionText}>
              {currentQuestion.question}
            </ThemedText>
          </View>

          <View style={styles.optionsContainer}>
            {currentQuestion.options.map((option, index) => (
              <AnswerOption
                key={index}
                text={option}
                index={index}
                isSelected={selectedAnswer === index}
                isCorrect={index === currentQuestion.correctIndex}
                showResult={showResult}
                onPress={() => handleSelectAnswer(index)}
                disabled={showResult}
              />
            ))}
          </View>
        </Animated.View>
      </ScrollView>

      {showResult ? (
        <FeedbackPanel
          isCorrect={selectedAnswer === currentQuestion.correctIndex}
          explanation={currentQuestion.explanation}
          onContinue={handleContinue}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  progressContainer: {
    position: "absolute",
    left: Spacing.lg,
    right: Spacing.lg,
    zIndex: 10,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing["5xl"],
  },
  questionNumber: {
    alignSelf: "flex-start",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.lg,
  },
  questionCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.xl,
  },
  questionText: {
    lineHeight: 32,
  },
  optionsContainer: {
    gap: Spacing.sm,
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.xl,
  },
  emptyTitle: {
    textAlign: "center",
  },
});
