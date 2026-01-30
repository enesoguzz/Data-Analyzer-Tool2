import React, { useState } from "react";
import { View, StyleSheet, TextInput, Alert, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import Animated, { FadeInUp } from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { useTheme } from "@/hooks/useTheme";
import { useApp } from "@/contexts/AppContext";
import { Spacing, BorderRadius, Shadows, Colors } from "@/constants/theme";
import { getGradeLevel } from "@/data/curriculum";

const avatarColors = [
  "#FF6B35",
  "#FFC93C",
  "#6BCF7F",
  "#4A90E2",
  "#9B59B6",
  "#E74C3C",
];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme, isDark } = useTheme();
  const { userData, setDisplayName, setAvatarIndex, resetProgress } = useApp();

  const [name, setName] = useState(userData.displayName);
  const [selectedAvatar, setSelectedAvatar] = useState(userData.avatarIndex);

  const handleSave = async () => {
    await setDisplayName(name);
    await setAvatarIndex(selectedAvatar);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const handleReset = () => {
    Alert.alert(
      "İlerlemeyi Sıfırla",
      "Tüm ilerleme ve ayarların silinecek. Bu işlem geri alınamaz.",
      [
        { text: "İptal", style: "cancel" },
        {
          text: "Sıfırla",
          style: "destructive",
          onPress: async () => {
            await resetProgress();
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          },
        },
      ]
    );
  };

  const getLevelLabel = () => {
    if (!userData.grade) return "";
    const level = getGradeLevel(userData.grade);
    if (level === "primary") return "İlkokul";
    if (level === "middle") return "Ortaokul";
    return "Lise";
  };

  return (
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
            { backgroundColor: avatarColors[selectedAvatar] },
          ]}
        >
          <Feather name="user" size={48} color="#FFFFFF" />
        </View>
        <ThemedText type="h2" style={styles.userName}>
          {userData.displayName}
        </ThemedText>
        <ThemedText type="small" style={{ color: theme.textSecondary }}>
          {userData.grade}. Sınıf - {getLevelLabel()}
        </ThemedText>
      </Animated.View>

      <Animated.View
        entering={FadeInUp.delay(200).springify()}
        style={[
          styles.card,
          { backgroundColor: isDark ? "#2A2C2E" : "#FFFFFF" },
          Shadows.card,
        ]}
      >
        <ThemedText type="h4" style={styles.cardTitle}>
          Avatar Seç
        </ThemedText>
        <View style={styles.avatarGrid}>
          {avatarColors.map((color, index) => (
            <Pressable
              key={index}
              onPress={() => {
                setSelectedAvatar(index);
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              }}
              style={[
                styles.avatarOption,
                { backgroundColor: color },
                selectedAvatar === index && styles.avatarSelected,
              ]}
            >
              <Feather name="user" size={24} color="#FFFFFF" />
              {selectedAvatar === index && (
                <View style={styles.checkMark}>
                  <Feather name="check" size={12} color="#FFFFFF" />
                </View>
              )}
            </Pressable>
          ))}
        </View>
      </Animated.View>

      <Animated.View
        entering={FadeInUp.delay(300).springify()}
        style={[
          styles.card,
          { backgroundColor: isDark ? "#2A2C2E" : "#FFFFFF" },
          Shadows.card,
        ]}
      >
        <ThemedText type="h4" style={styles.cardTitle}>
          İsim
        </ThemedText>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: isDark ? "#353739" : "#F8F9FA",
              color: theme.text,
              borderColor: isDark ? "#404244" : "#E9ECEF",
            },
          ]}
          value={name}
          onChangeText={setName}
          placeholder="İsmini gir"
          placeholderTextColor={theme.textSecondary}
        />
      </Animated.View>

      <Animated.View entering={FadeInUp.delay(400).springify()}>
        <Button onPress={handleSave} style={styles.saveButton}>
          Kaydet
        </Button>
      </Animated.View>

      <Animated.View
        entering={FadeInUp.delay(500).springify()}
        style={[
          styles.card,
          { backgroundColor: isDark ? "#2A2C2E" : "#FFFFFF" },
          Shadows.card,
        ]}
      >
        <ThemedText type="h4" style={styles.cardTitle}>
          Tehlikeli Bölge
        </ThemedText>
        <ThemedText type="small" style={[styles.dangerText, { color: theme.textSecondary }]}>
          İlerleme sıfırlandığında tüm veriler silinir ve uygulama baştan başlar.
        </ThemedText>
        <Button
          onPress={handleReset}
          variant="outline"
          style={[styles.resetButton, { borderColor: Colors.light.error }]}
        >
          <ThemedText type="button" style={{ color: Colors.light.error }}>
            İlerlemeyi Sıfırla
          </ThemedText>
        </Button>
      </Animated.View>
    </KeyboardAwareScrollViewCompat>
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
  card: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.lg,
  },
  cardTitle: {
    marginBottom: Spacing.md,
  },
  avatarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  avatarOption: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  avatarSelected: {
    borderWidth: 3,
    borderColor: "#FFFFFF",
  },
  checkMark: {
    position: "absolute",
    bottom: -2,
    right: -2,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: Colors.light.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  input: {
    height: Spacing.inputHeight,
    borderRadius: BorderRadius.xs,
    paddingHorizontal: Spacing.md,
    fontSize: 16,
    borderWidth: 1,
  },
  saveButton: {
    marginBottom: Spacing.lg,
  },
  dangerText: {
    marginBottom: Spacing.md,
  },
  resetButton: {
    borderWidth: 2,
  },
});
