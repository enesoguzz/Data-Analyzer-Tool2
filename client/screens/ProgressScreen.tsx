import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import Animated, { FadeInUp } from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { StatCard } from "@/components/StatCard";
import { ProgressBar } from "@/components/ProgressBar";
import { EmptyState } from "@/components/EmptyState";
import { useTheme } from "@/hooks/useTheme";
import { useApp } from "@/contexts/AppContext";
import { useAuth } from "@/contexts/AuthContext";
import { Spacing, BorderRadius, Shadows, Colors } from "@/constants/theme";

export default function ProgressScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme, isDark } = useTheme();
  const { userData, subjects } = useApp();
  const { user } = useAuth();

  const hasProgress = userData.xp > 0 || userData.completedUnits.length > 0;

  if (!hasProgress) {
    return (
      <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
        <EmptyState
          image={require("../../assets/images/empty-progress.png")}
          title="Henuz ilerleme yok"
          description="Derslerini tamamlayarak ilerlemeni takip edebilirsin."
        />
      </View>
    );
  }

  const totalUnits = subjects.length * 5;
  const completedPercent = totalUnits > 0
    ? Math.round((userData.completedUnits.length / totalUnits) * 100)
    : 0;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.backgroundRoot }]}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: tabBarHeight + Spacing.xl,
        },
      ]}
      scrollIndicatorInsets={{ bottom: insets.bottom }}
      showsVerticalScrollIndicator={false}
    >
      <Animated.View entering={FadeInUp.delay(100).springify()}>
        <ThemedText type="h1" style={styles.greeting}>
          Merhaba, {user?.fullName || "Kullanici"}!
        </ThemedText>
        <ThemedText type="body" style={[styles.subtitle, { color: theme.textSecondary }]}>
          Iste ogrenme yolculugundaki ilerleme durumun.
        </ThemedText>
      </Animated.View>

      <View style={styles.statsRow}>
        <StatCard
          icon="zap"
          label="XP"
          value={userData.xp}
          color={Colors.light.secondary}
          index={0}
        />
        <View style={{ width: Spacing.md }} />
        <StatCard
          icon="trending-up"
          label="Seri"
          value={`${userData.streak} gun`}
          color={Colors.light.primary}
          index={1}
        />
      </View>

      <Animated.View
        entering={FadeInUp.delay(300).springify()}
        style={[
          styles.progressCard,
          { backgroundColor: isDark ? theme.cardBg : "#FFFFFF" },
          Shadows.card,
        ]}
      >
        <View style={styles.progressHeader}>
          <ThemedText type="h3">Genel Ilerleme</ThemedText>
          <ThemedText type="h3" style={{ color: Colors.light.accent }}>
            %{completedPercent}
          </ThemedText>
        </View>
        <ProgressBar
          progress={completedPercent}
          height={12}
          fillColor={Colors.light.accent}
        />
        <ThemedText type="small" style={[styles.progressSubtext, { color: theme.textSecondary }]}>
          {userData.completedUnits.length} / {totalUnits} unite tamamlandi
        </ThemedText>
      </Animated.View>

      <Animated.View entering={FadeInUp.delay(400).springify()}>
        <ThemedText type="h2" style={styles.sectionTitle}>
          Ders Ilerlemeleri
        </ThemedText>
        {subjects.map((subject) => {
          const subjectUnits = userData.completedUnits.filter((u) => u.startsWith(subject.id.slice(0, 2)));
          const subjectPercent = Math.round((subjectUnits.length / 5) * 100);
          const subjectColor = Colors.light[subject.color as keyof typeof Colors.light] as string;

          return (
            <View
              key={subject.id}
              style={[
                styles.subjectProgress,
                { backgroundColor: isDark ? theme.cardBg : "#FFFFFF" },
                Shadows.card,
              ]}
            >
              <View style={styles.subjectHeader}>
                <ThemedText type="h4">{subject.name}</ThemedText>
                <ThemedText type="small" style={{ color: subjectColor }}>
                  %{subjectPercent}
                </ThemedText>
              </View>
              <ProgressBar
                progress={subjectPercent}
                height={8}
                fillColor={subjectColor}
              />
            </View>
          );
        })}
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.lg,
  },
  greeting: {
    marginBottom: Spacing.xs,
  },
  subtitle: {
    marginBottom: Spacing.xl,
  },
  statsRow: {
    flexDirection: "row",
    marginBottom: Spacing.xl,
  },
  progressCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.xl,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  progressSubtext: {
    marginTop: Spacing.sm,
    textAlign: "center",
  },
  sectionTitle: {
    marginBottom: Spacing.md,
  },
  subjectProgress: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
  },
  subjectHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
});
