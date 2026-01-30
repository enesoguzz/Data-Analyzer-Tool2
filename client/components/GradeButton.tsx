import React from "react";
import { StyleSheet, Pressable, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { BorderRadius, Spacing, Colors, Shadows } from "@/constants/theme";
import { getGradeLevel } from "@/data/curriculum";

interface GradeButtonProps {
  grade: number;
  isSelected: boolean;
  onPress: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function GradeButton({ grade, isSelected, onPress }: GradeButtonProps) {
  const { theme, isDark } = useTheme();
  const scale = useSharedValue(1);

  const level = getGradeLevel(grade);
  
  const getLevelLabel = () => {
    if (level === "primary") return "İlkokul";
    if (level === "middle") return "Ortaokul";
    return "Lise";
  };

  const getLevelColor = () => {
    if (level === "primary") return Colors.light.accent;
    if (level === "middle") return Colors.light.secondary;
    return Colors.light.primary;
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onPress();
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.button,
        {
          backgroundColor: isSelected ? getLevelColor() : (isDark ? "#2A2C2E" : "#FFFFFF"),
          borderColor: isSelected ? getLevelColor() : (isDark ? "#404244" : "#E9ECEF"),
        },
        Shadows.card,
        animatedStyle,
      ]}
    >
      <ThemedText
        type="h1"
        style={[
          styles.gradeNumber,
          { color: isSelected ? "#FFFFFF" : theme.text },
        ]}
      >
        {grade}
      </ThemedText>
      <ThemedText
        type="small"
        style={[
          styles.levelLabel,
          { color: isSelected ? "rgba(255,255,255,0.9)" : (isDark ? "#9BA1A6" : "#6B7280") },
        ]}
      >
        {getLevelLabel()}
      </ThemedText>
      {isSelected && (
        <View style={[styles.checkmark, { backgroundColor: "rgba(255,255,255,0.3)" }]}>
          <ThemedText style={{ color: "#FFFFFF", fontSize: 12 }}>✓</ThemedText>
        </View>
      )}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: "30%",
    aspectRatio: 1,
    borderRadius: BorderRadius.lg,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    marginBottom: Spacing.md,
    position: "relative",
  },
  gradeNumber: {
    fontSize: 32,
  },
  levelLabel: {
    marginTop: 2,
  },
  checkmark: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
});
