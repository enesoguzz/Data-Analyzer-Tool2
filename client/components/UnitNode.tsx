import React from "react";
import { View, StyleSheet, Pressable } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withSequence,
  withDelay,
  FadeInUp,
} from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { BorderRadius, Spacing, Colors, Shadows } from "@/constants/theme";
import { Unit } from "@/data/curriculum";

interface UnitNodeProps {
  unit: Unit;
  subjectColor: string;
  isCompleted: boolean;
  isLocked: boolean;
  isCurrent: boolean;
  onPress: () => void;
  index: number;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function UnitNode({
  unit,
  subjectColor,
  isCompleted,
  isLocked,
  isCurrent,
  onPress,
  index,
}: UnitNodeProps) {
  const { theme, isDark } = useTheme();
  const scale = useSharedValue(1);

  const color = Colors.light[subjectColor as keyof typeof Colors.light] as string;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    if (!isLocked) {
      scale.value = withSpring(0.95);
    }
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const handlePress = () => {
    if (!isLocked) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      onPress();
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      scale.value = withSequence(
        withSpring(1.05),
        withSpring(0.95),
        withSpring(1)
      );
    }
  };

  const getNodeStyle = () => {
    if (isCompleted) {
      return {
        backgroundColor: Colors.light.accent,
        borderColor: Colors.light.accent,
      };
    }
    if (isCurrent) {
      return {
        backgroundColor: color,
        borderColor: color,
      };
    }
    if (isLocked) {
      return {
        backgroundColor: isDark ? "#2A2C2E" : "#F8F9FA",
        borderColor: isDark ? "#404244" : "#E9ECEF",
      };
    }
    return {
      backgroundColor: color,
      borderColor: color,
    };
  };

  const getIcon = () => {
    if (isCompleted) return "check";
    if (isLocked) return "lock";
    return "play";
  };

  const getIconColor = () => {
    if (isLocked) return isDark ? "#687076" : "#9CA3AF";
    return "#FFFFFF";
  };

  const isLeft = index % 2 === 0;

  return (
    <Animated.View
      entering={FadeInUp.delay(index * 100).springify()}
      style={[
        styles.container,
        { alignItems: isLeft ? "flex-start" : "flex-end" },
      ]}
    >
      <AnimatedPressable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[
          styles.nodeWrapper,
          { flexDirection: isLeft ? "row" : "row-reverse" },
          animatedStyle,
        ]}
      >
        <View style={[styles.node, getNodeStyle(), !isLocked && Shadows.card]}>
          <Feather name={getIcon()} size={24} color={getIconColor()} />
        </View>
        <View style={[styles.labelContainer, { alignItems: isLeft ? "flex-start" : "flex-end" }]}>
          <ThemedText
            type="h4"
            style={[
              styles.title,
              { color: isLocked ? (isDark ? "#687076" : "#9CA3AF") : theme.text },
            ]}
          >
            {unit.title}
          </ThemedText>
          {isCompleted ? (
            <ThemedText type="small" style={{ color: Colors.light.accent }}>
              Tamamlandı
            </ThemedText>
          ) : isCurrent ? (
            <ThemedText type="small" style={{ color }}>
              Devam Et
            </ThemedText>
          ) : null}
        </View>
      </AnimatedPressable>
      {index < 4 && (
        <View
          style={[
            styles.connector,
            {
              backgroundColor: isCompleted ? Colors.light.accent : (isDark ? "#404244" : "#E9ECEF"),
              left: isLeft ? 35 : undefined,
              right: isLeft ? undefined : 35,
            },
          ]}
        />
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing["3xl"],
    position: "relative",
  },
  nodeWrapper: {
    alignItems: "center",
    gap: Spacing.md,
  },
  node: {
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
  },
  labelContainer: {
    flex: 1,
    paddingHorizontal: Spacing.sm,
  },
  title: {
    marginBottom: 2,
  },
  connector: {
    position: "absolute",
    width: 4,
    height: 40,
    bottom: -35,
    borderRadius: 2,
  },
});
