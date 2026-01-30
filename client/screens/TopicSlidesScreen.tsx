import React, { useState, useRef } from "react";
import { View, StyleSheet, Dimensions, FlatList, ViewToken } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import Animated, { FadeIn, FadeInRight } from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { ProgressBar } from "@/components/ProgressBar";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows, Colors } from "@/constants/theme";
import { getTopicSlidesForUnit, TopicSlide, subjects } from "@/data/curriculum";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, "TopicSlides">;
  route: RouteProp<RootStackParamList, "TopicSlides">;
};

const { width } = Dimensions.get("window");

export default function TopicSlidesScreen({ navigation, route }: Props) {
  const { unitId, subjectId } = route.params;
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const { theme, isDark } = useTheme();
  
  const slides = getTopicSlidesForUnit(unitId);
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const subject = subjects.find((s) => s.id === subjectId);
  const subjectColor = subject
    ? (Colors.light[subject.color as keyof typeof Colors.light] as string)
    : Colors.light.primary;

  const progress = slides.length > 0 ? ((currentIndex + 1) / slides.length) * 100 : 0;

  const handleNext = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      navigation.replace("Practice", { unitId, subjectId });
    }
  };

  const onViewableItemsChanged = useRef(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    if (viewableItems.length > 0 && viewableItems[0].index !== null) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const viewabilityConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const renderSlide = ({ item, index }: { item: TopicSlide; index: number }) => (
    <Animated.View
      entering={FadeInRight.delay(100)}
      style={[
        styles.slideContainer,
        { width: width - Spacing.lg * 2 },
      ]}
    >
      <View
        style={[
          styles.slide,
          { backgroundColor: isDark ? "#2A2C2E" : "#FFFFFF" },
          Shadows.card,
        ]}
      >
        <View style={[styles.slideNumber, { backgroundColor: `${subjectColor}20` }]}>
          <ThemedText type="button" style={{ color: subjectColor }}>
            {index + 1} / {slides.length}
          </ThemedText>
        </View>
        <ThemedText type="h2" style={styles.slideTitle}>
          {item.title}
        </ThemedText>
        <ThemedText type="body" style={[styles.slideContent, { color: theme.textSecondary }]}>
          {item.content}
        </ThemedText>
      </View>
    </Animated.View>
  );

  if (slides.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
        <View style={[styles.emptyContainer, { paddingTop: headerHeight + Spacing.xl }]}>
          <ThemedText type="h2" style={styles.emptyTitle}>
            Bu ünite için henüz içerik yok
          </ThemedText>
          <Button
            onPress={() => navigation.replace("Practice", { unitId, subjectId })}
            style={styles.emptyButton}
          >
            Alıştırmaya Geç
          </Button>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <Animated.View
        entering={FadeIn}
        style={[styles.progressContainer, { top: headerHeight + Spacing.sm }]}
      >
        <ProgressBar progress={progress} height={6} fillColor={subjectColor} />
      </Animated.View>

      <FlatList
        ref={flatListRef}
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={renderSlide}
        contentContainerStyle={[
          styles.listContent,
          { paddingTop: headerHeight + Spacing["3xl"] },
        ]}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        getItemLayout={(_, index) => ({
          length: width - Spacing.lg * 2,
          offset: (width - Spacing.lg * 2) * index,
          index,
        })}
      />

      <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.xl }]}>
        <Button onPress={handleNext}>
          {currentIndex < slides.length - 1 ? "Devam Et" : "Alıştırmaya Başla"}
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  progressContainer: {
    position: "absolute",
    left: Spacing.lg,
    right: Spacing.lg,
    zIndex: 10,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
  },
  slideContainer: {
    flex: 1,
    justifyContent: "center",
    paddingRight: Spacing.lg,
  },
  slide: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    minHeight: 300,
  },
  slideNumber: {
    alignSelf: "flex-start",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.lg,
  },
  slideTitle: {
    marginBottom: Spacing.lg,
  },
  slideContent: {
    lineHeight: 28,
  },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.xl,
  },
  emptyTitle: {
    textAlign: "center",
    marginBottom: Spacing.xl,
  },
  emptyButton: {
    width: "100%",
  },
});
