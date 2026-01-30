import React from "react";
import { StyleSheet, Pressable } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { BorderRadius, Spacing, Colors } from "@/constants/theme";
import { Subject } from "@/data/curriculum";

interface SubjectPillProps {
  subject: Subject;
  isSelected: boolean;
  onPress: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function SubjectPill({ subject, isSelected, onPress }: SubjectPillProps) {
  const { theme, isDark } = useTheme();
  const scale = useSharedValue(1);

  const subjectColor = Colors.light[subject.color as keyof typeof Colors.light] as string;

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
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.pill,
        {
          backgroundColor: isSelected ? subjectColor : (isDark ? "#2A2C2E" : "#F8F9FA"),
          borderColor: isSelected ? subjectColor : (isDark ? "#404244" : "#E9ECEF"),
        },
        animatedStyle,
      ]}
    >
      <Feather
        name={subject.icon as any}
        size={16}
        color={isSelected ? "#FFFFFF" : subjectColor}
        style={styles.icon}
      />
      <ThemedText
        type="small"
        style={[
          styles.text,
          { color: isSelected ? "#FFFFFF" : theme.text },
        ]}
      >
        {subject.name}
      </ThemedText>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    marginRight: Spacing.sm,
  },
  icon: {
    marginRight: Spacing.xs,
  },
  text: {
    fontWeight: "600",
  },
});
