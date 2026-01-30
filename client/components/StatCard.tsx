import React from "react";
import { View, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import Animated, { FadeInUp } from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows, Colors } from "@/constants/theme";

interface StatCardProps {
  icon: string;
  label: string;
  value: string | number;
  color?: string;
  index?: number;
}

export function StatCard({ icon, label, value, color, index = 0 }: StatCardProps) {
  const { theme, isDark } = useTheme();
  const iconColor = color || Colors.light.primary;

  return (
    <Animated.View
      entering={FadeInUp.delay(index * 100).springify()}
      style={[
        styles.card,
        { backgroundColor: isDark ? "#2A2C2E" : "#FFFFFF" },
        Shadows.card,
      ]}
    >
      <View style={[styles.iconContainer, { backgroundColor: `${iconColor}20` }]}>
        <Feather name={icon as any} size={24} color={iconColor} />
      </View>
      <ThemedText type="h1" style={styles.value}>
        {value}
      </ThemedText>
      <ThemedText type="small" style={{ color: theme.textSecondary }}>
        {label}
      </ThemedText>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    alignItems: "center",
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  value: {
    marginBottom: 2,
  },
});
