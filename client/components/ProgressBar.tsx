import React from "react";
import { View, StyleSheet } from "react-native";
import Animated, {
  useAnimatedStyle,
  withSpring,
  WithSpringConfig,
} from "react-native-reanimated";

import { useTheme } from "@/hooks/useTheme";
import { Colors } from "@/constants/theme";

interface ProgressBarProps {
  progress: number;
  height?: number;
  backgroundColor?: string;
  fillColor?: string;
}

const springConfig: WithSpringConfig = {
  damping: 20,
  stiffness: 100,
};

export function ProgressBar({
  progress,
  height = 8,
  backgroundColor,
  fillColor,
}: ProgressBarProps) {
  const { theme, isDark } = useTheme();

  const animatedStyle = useAnimatedStyle(() => ({
    width: withSpring(`${Math.min(Math.max(progress, 0), 100)}%`, springConfig),
  }));

  return (
    <View
      style={[
        styles.container,
        {
          height,
          backgroundColor: backgroundColor || (isDark ? "#353739" : "#E9ECEF"),
          borderRadius: height / 2,
        },
      ]}
    >
      <Animated.View
        style={[
          styles.fill,
          {
            backgroundColor: fillColor || Colors.light.primary,
            borderRadius: height / 2,
          },
          animatedStyle,
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    overflow: "hidden",
  },
  fill: {
    height: "100%",
  },
});
