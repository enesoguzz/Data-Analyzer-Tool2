import React from "react";
import { View, StyleSheet } from "react-native";
import Animated, { FadeInDown, FadeOutDown } from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";

import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { Spacing, BorderRadius, Colors } from "@/constants/theme";

interface FeedbackPanelProps {
  isCorrect: boolean;
  explanation: string;
  onContinue: () => void;
}

export function FeedbackPanel({ isCorrect, explanation, onContinue }: FeedbackPanelProps) {
  const backgroundColor = isCorrect ? Colors.light.accent : Colors.light.error;

  return (
    <Animated.View
      entering={FadeInDown.springify()}
      exiting={FadeOutDown}
      style={[styles.container, { backgroundColor }]}
    >
      <View style={styles.header}>
        <Feather
          name={isCorrect ? "check-circle" : "x-circle"}
          size={28}
          color="#FFFFFF"
        />
        <ThemedText type="h2" style={styles.title}>
          {isCorrect ? "Doğru!" : "Yanlış!"}
        </ThemedText>
      </View>
      <ThemedText type="body" style={styles.explanation}>
        {explanation}
      </ThemedText>
      <Button
        onPress={onContinue}
        variant="ghost"
        style={styles.button}
      >
        <ThemedText type="button" style={{ color: "#FFFFFF" }}>
          Devam Et
        </ThemedText>
      </Button>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.xl,
    borderTopLeftRadius: BorderRadius.lg,
    borderTopRightRadius: BorderRadius.lg,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  title: {
    color: "#FFFFFF",
    marginLeft: Spacing.sm,
  },
  explanation: {
    color: "rgba(255,255,255,0.9)",
    marginBottom: Spacing.lg,
  },
  button: {
    backgroundColor: "rgba(255,255,255,0.2)",
    borderWidth: 0,
  },
});
