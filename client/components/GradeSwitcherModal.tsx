import React, { useState } from "react";
import { View, StyleSheet, Modal, Pressable, FlatList } from "react-native";
import { Feather } from "@expo/vector-icons";
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Colors, Shadows } from "@/constants/theme";
import { getGradeLevel } from "@/data/curriculum";

interface GradeSwitcherModalProps {
  visible: boolean;
  currentGrade: number;
  onSelect: (grade: number) => void;
  onClose: () => void;
}

const grades = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

const getLevelLabel = (grade: number) => {
  const level = getGradeLevel(grade);
  if (level === "primary") return "İlkokul";
  if (level === "middle") return "Ortaokul";
  return "Lise";
};

const getLevelColor = (grade: number) => {
  const level = getGradeLevel(grade);
  if (level === "primary") return Colors.light.success;
  if (level === "middle") return Colors.light.accent;
  return Colors.light.secondary;
};

export function GradeSwitcherModal({ visible, currentGrade, onSelect, onClose }: GradeSwitcherModalProps) {
  const { theme, isDark } = useTheme();
  const [selected, setSelected] = useState(currentGrade);

  const handleConfirm = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onSelect(selected);
    onClose();
  };

  const renderGradeItem = ({ item }: { item: number }) => {
    const isSelected = selected === item;
    const levelColor = getLevelColor(item);

    return (
      <Pressable
        onPress={() => {
          setSelected(item);
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }}
        style={[
          styles.gradeItem,
          {
            backgroundColor: isSelected ? levelColor : (isDark ? theme.cardBg : "#FFFFFF"),
            borderColor: isSelected ? levelColor : theme.cardBorder,
          },
        ]}
        testID={`grade-option-${item}`}
      >
        <ThemedText
          type="h2"
          style={[
            styles.gradeNumber,
            { color: isSelected ? "#FFFFFF" : theme.text },
          ]}
        >
          {item}
        </ThemedText>
        <View>
          <ThemedText
            type="h4"
            style={{ color: isSelected ? "#FFFFFF" : theme.text }}
          >
            {item}. Sınıf
          </ThemedText>
          <ThemedText
            type="small"
            style={{ color: isSelected ? "rgba(255,255,255,0.8)" : theme.textSecondary }}
          >
            {getLevelLabel(item)}
          </ThemedText>
        </View>
        {isSelected ? (
          <View style={styles.checkContainer}>
            <Feather name="check" size={20} color="#FFFFFF" />
          </View>
        ) : null}
      </Pressable>
    );
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <Animated.View
        entering={FadeIn.duration(200)}
        exiting={FadeOut.duration(200)}
        style={styles.overlay}
      >
        <Pressable style={styles.overlayPress} onPress={onClose} />
        <Animated.View
          entering={SlideInDown.springify().damping(20)}
          exiting={SlideOutDown.duration(200)}
          style={[
            styles.modal,
            { backgroundColor: isDark ? theme.backgroundRoot : "#FFFFFF" },
          ]}
        >
          <View style={styles.handle} />
          <View style={styles.modalHeader}>
            <ThemedText type="h1" style={styles.modalTitle}>
              Sınıf Değiştir
            </ThemedText>
            <Pressable onPress={onClose} style={styles.closeButton} testID="close-grade-modal">
              <Feather name="x" size={24} color={theme.text} />
            </Pressable>
          </View>

          <FlatList
            data={grades}
            keyExtractor={(item) => item.toString()}
            renderItem={renderGradeItem}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.gradeList}
            showsVerticalScrollIndicator={false}
          />

          <View style={styles.modalFooter}>
            <Button onPress={handleConfirm} testID="button-confirm-grade">
              {selected}. Sınıfa Geç
            </Button>
          </View>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  overlayPress: {
    flex: 1,
  },
  modal: {
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    maxHeight: "85%",
    paddingBottom: Spacing["2xl"],
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: "#D4D4D4",
    borderRadius: 2,
    alignSelf: "center",
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  modalTitle: {},
  closeButton: {
    padding: Spacing.xs,
  },
  gradeList: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
  row: {
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  gradeItem: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    gap: Spacing.sm,
  },
  gradeNumber: {
    width: 40,
    textAlign: "center",
    fontSize: 28,
  },
  checkContainer: {
    marginLeft: "auto",
  },
  modalFooter: {
    paddingHorizontal: Spacing.xl,
  },
});
