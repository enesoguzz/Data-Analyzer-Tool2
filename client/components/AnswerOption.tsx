import React from "react";
import { StyleSheet, Pressable, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withSequence,
} from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { BorderRadius, Spacing, Colors, Shadows } from "@/constants/theme";

interface AnswerOptionProps {
  text: string;
  index: number;
  isSelected: boolean;
  isCorrect: boolean | null;
  showResult: boolean;
  onPress: () => void;
  disabled: boolean;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const optionLabels = ["A", "B", "C", "D"];

export function AnswerOption({
  text,
  index,
  isSelected,
  isCorrect,
  showResult,
  onPress,
  disabled,
}: AnswerOptionProps) {
  const { theme, isDark } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    if (!disabled) {
      scale.value = withSpring(0.98);
    }
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const handlePress = () => {
    if (!disabled) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      onPress();
    }
  };

  const getBackgroundColor = () => {
    if (showResult && isSelected) {
      return isCorrect ? Colors.light.accent : Colors.light.error;
    }
    if (showResult && isCorrect) {
      return Colors.light.accent;
    }
    if (isSelected) {
      return Colors.light.primary;
    }
    return isDark ? "#2A2C2E" : "#FFFFFF";
  };

  const getBorderColor = () => {
    if (showResult && isSelected) {
      return isCorrect ? Colors.light.accent : Colors.light.error;
    }
    if (showResult && isCorrect) {
      return Colors.light.accent;
    }
    if (isSelected) {
      return Colors.light.primary;
    }
    return isDark ? "#404244" : "#E9ECEF";
  };

  const getTextColor = () => {
    if ((showResult && isSelected) || (showResult && isCorrect) || isSelected) {
      return "#FFFFFF";
    }
    return theme.text;
  };

  const getLabelBgColor = () => {
    if ((showResult && isSelected) || (showResult && isCorrect) || isSelected) {
      return "rgba(255,255,255,0.2)";
    }
    return isDark ? "#353739" : "#F8F9FA";
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      style={[
        styles.option,
        {
          backgroundColor: getBackgroundColor(),
          borderColor: getBorderColor(),
        },
        Shadows.card,
        animatedStyle,
      ]}
    >
      <View style={[styles.label, { backgroundColor: getLabelBgColor() }]}>
        <ThemedText type="button" style={{ color: getTextColor() }}>
          {optionLabels[index]}
        </ThemedText>
      </View>
      <ThemedText
        type="body"
        style={[styles.text, { color: getTextColor() }]}
        numberOfLines={3}
      >
        {text}
      </ThemedText>
      {showResult && isCorrect && (
        <Feather name="check-circle" size={20} color="#FFFFFF" />
      )}
      {showResult && isSelected && !isCorrect && (
        <Feather name="x-circle" size={20} color="#FFFFFF" />
      )}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  option: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    borderWidth: 2,
    marginBottom: Spacing.sm,
  },
  label: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  text: {
    flex: 1,
  },
});
