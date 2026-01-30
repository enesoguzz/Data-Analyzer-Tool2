import React from "react";
import { View, StyleSheet, ScrollView, FlatList } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation, CompositeNavigationProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import Animated, { FadeIn } from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { SubjectPill } from "@/components/SubjectPill";
import { UnitNode } from "@/components/UnitNode";
import { EmptyState } from "@/components/EmptyState";
import { useTheme } from "@/hooks/useTheme";
import { useApp } from "@/contexts/AppContext";
import { Spacing } from "@/constants/theme";
import { getUnitsForSubject, subjects as allSubjects } from "@/data/curriculum";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import { MainTabParamList } from "@/navigation/MainTabNavigator";

type NavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, "PathTab">,
  NativeStackNavigationProp<RootStackParamList>
>;

export default function PathScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const {
    userData,
    subjects,
    selectedSubjectId,
    setSelectedSubjectId,
  } = useApp();

  const selectedSubject = subjects.find((s) => s.id === selectedSubjectId);
  const units = selectedSubjectId && userData.grade
    ? getUnitsForSubject(selectedSubjectId, userData.grade)
    : [];

  const handleUnitPress = (unitId: string, isLocked: boolean) => {
    if (isLocked) return;
    navigation.navigate("TopicSlides", { unitId, subjectId: selectedSubjectId! });
  };

  if (subjects.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
        <EmptyState
          image={require("../../assets/images/empty-path.png")}
          title="Henüz ders yok"
          description="Bir sınıf seçerek derslerini görüntüleyebilirsin."
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <Animated.View entering={FadeIn} style={[styles.subjectSelector, { top: headerHeight }]}>
        <FlatList
          data={subjects}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.subjectList}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <SubjectPill
              subject={item}
              isSelected={item.id === selectedSubjectId}
              onPress={() => setSelectedSubjectId(item.id)}
            />
          )}
        />
      </Animated.View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: headerHeight + 60 + Spacing.xl,
            paddingBottom: tabBarHeight + Spacing.xl,
          },
        ]}
        scrollIndicatorInsets={{ bottom: insets.bottom }}
        showsVerticalScrollIndicator={false}
      >
        {selectedSubject ? (
          <View style={styles.header}>
            <ThemedText type="h2">{selectedSubject.name}</ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              {userData.grade}. Sınıf
            </ThemedText>
          </View>
        ) : null}

        <View style={styles.pathContainer}>
          {units.map((unit, index) => {
            const isCompleted = userData.completedUnits.includes(unit.id);
            const previousCompleted = index === 0 || userData.completedUnits.includes(units[index - 1].id);
            const isLocked = index > 0 && !previousCompleted;
            const isCurrent = !isCompleted && previousCompleted;

            return (
              <UnitNode
                key={unit.id}
                unit={unit}
                subjectColor={selectedSubject?.color || "primary"}
                isCompleted={isCompleted}
                isLocked={isLocked}
                isCurrent={isCurrent}
                onPress={() => handleUnitPress(unit.id, isLocked)}
                index={index}
              />
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  subjectSelector: {
    position: "absolute",
    left: 0,
    right: 0,
    zIndex: 10,
    paddingVertical: Spacing.sm,
  },
  subjectList: {
    paddingHorizontal: Spacing.lg,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.lg,
  },
  header: {
    alignItems: "center",
    marginBottom: Spacing["2xl"],
  },
  pathContainer: {
    paddingTop: Spacing.lg,
  },
});
