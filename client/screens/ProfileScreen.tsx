import React, { useState } from "react";
import { View, StyleSheet, Alert, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import Animated, { FadeInUp } from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { GradeSwitcherModal } from "@/components/GradeSwitcherModal";
import { useTheme } from "@/hooks/useTheme";
import { useApp } from "@/contexts/AppContext";
import { useAuth } from "@/contexts/AuthContext";
import { Spacing, BorderRadius, Shadows, Colors } from "@/constants/theme";
import { getGradeLevel } from "@/data/curriculum";

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme, isDark } = useTheme();
  const { userData, setGrade, resetProgress } = useApp();
  const { user, logout } = useAuth();

  const [gradeModalVisible, setGradeModalVisible] = useState(false);

  const handleReset = () => {
    Alert.alert(
      "Ilerlemeyi Sifirla",
      "Tum ilerleme ve ayarlarin silinecek. Bu islem geri alinamaz.",
      [
        { text: "Iptal", style: "cancel" },
        {
          text: "Sifirla",
          style: "destructive",
          onPress: async () => {
            await resetProgress();
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          },
        },
      ]
    );
  };

  const handleLogout = () => {
    Alert.alert(
      "Cikis Yap",
      "Hesabindan cikmak istediginize emin misiniz?",
      [
        { text: "Iptal", style: "cancel" },
        {
          text: "Cikis Yap",
          style: "destructive",
          onPress: () => logout(),
        },
      ]
    );
  };

  const getLevelLabel = () => {
    if (!userData.grade) return "";
    const level = getGradeLevel(userData.grade);
    if (level === "primary") return "Ilkokul";
    if (level === "middle") return "Ortaokul";
    return "Lise";
  };

  const getLevelColor = () => {
    const level = getGradeLevel(userData.grade);
    if (level === "primary") return Colors.light.success;
    if (level === "middle") return Colors.light.accent;
    return Colors.light.secondary;
  };

  return (
    <>
      <KeyboardAwareScrollViewCompat
        style={[styles.container, { backgroundColor: theme.backgroundRoot }]}
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: headerHeight + Spacing.xl,
            paddingBottom: tabBarHeight + Spacing.xl,
          },
        ]}
        scrollIndicatorInsets={{ bottom: insets.bottom }}
      >
        <Animated.View entering={FadeInUp.delay(100).springify()} style={styles.avatarSection}>
          <View
            style={[
              styles.currentAvatar,
              { backgroundColor: Colors.light.primary },
            ]}
          >
            <Feather name="user" size={48} color="#FFFFFF" />
          </View>
          <ThemedText type="h2" style={styles.userName}>
            {user?.fullName || "Kullanici"}
          </ThemedText>
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            {user?.email}
          </ThemedText>
          <View style={[styles.gradeBadge, { backgroundColor: `${getLevelColor()}20` }]}>
            <ThemedText type="button" style={{ color: getLevelColor() }}>
              {userData.grade}. Sinif - {getLevelLabel()}
            </ThemedText>
          </View>
        </Animated.View>

        <Animated.View
          entering={FadeInUp.delay(200).springify()}
          style={[
            styles.card,
            { backgroundColor: isDark ? theme.cardBg : "#FFFFFF" },
            Shadows.card,
          ]}
        >
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Feather name="zap" size={20} color={Colors.light.secondary} />
              <ThemedText type="h3">{userData.xp}</ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>XP</ThemedText>
            </View>
            <View style={[styles.statDivider, { backgroundColor: theme.divider }]} />
            <View style={styles.statItem}>
              <Feather name="trending-up" size={20} color={Colors.light.primary} />
              <ThemedText type="h3">{userData.streak}</ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>Gun Serisi</ThemedText>
            </View>
            <View style={[styles.statDivider, { backgroundColor: theme.divider }]} />
            <View style={styles.statItem}>
              <Feather name="check-circle" size={20} color={Colors.light.accent} />
              <ThemedText type="h3">{userData.completedUnits.length}</ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>Unite</ThemedText>
            </View>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(300).springify()}>
          <Pressable
            onPress={() => setGradeModalVisible(true)}
            style={({ pressed }) => [
              styles.menuItem,
              { backgroundColor: isDark ? theme.cardBg : "#FFFFFF", opacity: pressed ? 0.8 : 1 },
              Shadows.card,
            ]}
            testID="button-change-grade"
          >
            <View style={[styles.menuIcon, { backgroundColor: `${Colors.light.accent}20` }]}>
              <Feather name="repeat" size={20} color={Colors.light.accent} />
            </View>
            <View style={styles.menuText}>
              <ThemedText type="h4">Sinif Degistir</ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                Mevcut: {userData.grade}. Sinif
              </ThemedText>
            </View>
            <Feather name="chevron-right" size={20} color={theme.textSecondary} />
          </Pressable>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(400).springify()}>
          <Pressable
            onPress={handleReset}
            style={({ pressed }) => [
              styles.menuItem,
              { backgroundColor: isDark ? theme.cardBg : "#FFFFFF", opacity: pressed ? 0.8 : 1 },
              Shadows.card,
            ]}
          >
            <View style={[styles.menuIcon, { backgroundColor: `${Colors.light.error}15` }]}>
              <Feather name="refresh-cw" size={20} color={Colors.light.error} />
            </View>
            <View style={styles.menuText}>
              <ThemedText type="h4">Ilerlemeyi Sifirla</ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                Tum ilerlemen silinir
              </ThemedText>
            </View>
            <Feather name="chevron-right" size={20} color={theme.textSecondary} />
          </Pressable>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(500).springify()}>
          <Button
            onPress={handleLogout}
            variant="outline"
            style={styles.logoutButton}
            testID="button-logout"
          >
            Cikis Yap
          </Button>
        </Animated.View>
      </KeyboardAwareScrollViewCompat>

      <GradeSwitcherModal
        visible={gradeModalVisible}
        currentGrade={userData.grade}
        onSelect={setGrade}
        onClose={() => setGradeModalVisible(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.lg,
  },
  avatarSection: {
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  currentAvatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  userName: {
    marginBottom: Spacing.xs,
  },
  gradeBadge: {
    marginTop: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  card: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.lg,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  statItem: {
    alignItems: "center",
    gap: Spacing.xs,
    flex: 1,
  },
  statDivider: {
    width: 1,
    height: 40,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
    gap: Spacing.md,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  menuText: {
    flex: 1,
  },
  logoutButton: {
    marginTop: Spacing.lg,
  },
});
