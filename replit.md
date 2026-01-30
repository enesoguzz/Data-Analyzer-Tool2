# BilgiYolu - Turkish Education App

## Overview
BilgiYolu is a Duolingo-style mobile education app for Turkish students in grades 1-12. It follows Turkey's MEB curriculum with a path-based learning flow.

## Features
- **Grade Selection**: Users select their grade (1-12) during onboarding
- **Subject-based Learning**: Different subjects for each grade level
  - Primary (1-4): Turkish, Math, Life Science/Science
  - Middle (5-8): Turkish, Math, Science, Social Studies, English
  - High (9-12): Math, Physics, Chemistry, Biology, Turkish Literature, English
- **Path-based Progress**: Winding path with unit nodes (like Duolingo)
- **Topic Slides**: Short, mobile-friendly educational content
- **Practice Sessions**: Multiple-choice questions with instant feedback
- **Progress Tracking**: XP, streaks, and subject-level progress
- **Local Storage**: Uses AsyncStorage for progress persistence

## Tech Stack
- **Frontend**: React Native with Expo
- **Backend**: Express.js (minimal - mainly for future features)
- **Storage**: AsyncStorage for local persistence
- **Fonts**: Nunito (Google Fonts)
- **Navigation**: React Navigation 7+

## Project Structure
```
client/
├── App.tsx                    # Main app with font loading and providers
├── components/                # Reusable UI components
│   ├── AnswerOption.tsx       # Quiz answer buttons
│   ├── Button.tsx             # Primary button component
│   ├── EmptyState.tsx         # Empty state with illustration
│   ├── FeedbackPanel.tsx      # Correct/incorrect feedback
│   ├── GradeButton.tsx        # Grade selection buttons
│   ├── ProgressBar.tsx        # Animated progress bar
│   ├── StatCard.tsx           # Stats display card
│   ├── SubjectPill.tsx        # Subject selector pills
│   ├── UnitNode.tsx           # Path unit nodes
│   └── ...
├── contexts/
│   └── AppContext.tsx         # Global app state and AsyncStorage
├── data/
│   └── curriculum.ts          # Subjects, units, slides, questions
├── navigation/
│   ├── OnboardingNavigator.tsx
│   ├── MainTabNavigator.tsx
│   └── RootStackNavigator.tsx
└── screens/
    ├── WelcomeScreen.tsx      # Onboarding welcome
    ├── GradeSelectionScreen.tsx
    ├── PathScreen.tsx         # Main learning path
    ├── ProgressScreen.tsx     # Stats and progress
    ├── ProfileScreen.tsx      # User settings
    ├── TopicSlidesScreen.tsx  # Educational content
    ├── PracticeScreen.tsx     # Quiz session
    └── ResultsScreen.tsx      # Quiz results
```

## Design System
- **Primary Color**: #FF6B35 (Vibrant orange)
- **Secondary Color**: #FFC93C (Warm yellow)
- **Accent Color**: #6BCF7F (Fresh green - correct answers)
- **Error Color**: #FF5252 (Bright red - incorrect answers)
- **Font**: Nunito (Regular, SemiBold, Bold)
- **Border Radius**: 12px for buttons/cards, rounded for pills

## Recent Changes
- Initial MVP implementation (January 2026)
- Onboarding flow with grade selection
- Path-based learning with subject pills
- Topic slides and practice sessions
- Progress tracking with XP and streaks
- Profile customization with avatars

## User Preferences
- App is fully in Turkish
- Clean, friendly, motivating design
- Duolingo-style patterns (one task per screen)
- Age-adaptive UI (bigger for younger grades)

## Running the App
- Frontend: `npm run expo:dev` (port 8081)
- Backend: `npm run server:dev` (port 5000)
