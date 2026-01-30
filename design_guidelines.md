# Design Guidelines: Turkish Education App

## Brand Identity

**Purpose**: An engaging, path-based learning companion for Turkish students (grades 1-12) that makes curriculum mastery feel like a game, not homework.

**Aesthetic Direction**: **Playful/toy-like** with deliberate restraint
- Rounded corners and soft shapes
- Bright, saturated accent colors against clean white
- Bouncy micro-interactions that reward progress
- Clear hierarchy that never overwhelms
- Age-adaptive UI density (bigger for younger, tighter for older grades)

**Memorable Element**: The path visualization - a flowing, colorful journey map showing completed/locked units as illustrated nodes on a winding trail. Each subject has its own visual theme expressed through node icons and trail colors.

---

## Navigation Architecture

**Type**: Stack-Only with Persistent Bottom Tabs (Hybrid)

**Screen Hierarchy**:
1. **Onboarding Flow** (Stack - First Launch Only)
   - Welcome → Grade Selection → Subject Overview → Path View
2. **Main App** (Tabs - 3 tabs):
   - **Path** (Home): Subject selector + unit path visualization
   - **Progress**: Stats, streaks, achievements
   - **Profile**: User info, settings, grade change
3. **Lesson Flow** (Modal Stack):
   - Topic Slides → Practice Session → Results → Return to Path

**No Authentication**: Local storage for progress with Profile screen including display name, avatar selection, and app preferences.

---

## Screen-by-Screen Specifications

### 1. Grade Selection (Onboarding)
- **Purpose**: User picks their grade (1-12) to load relevant curriculum
- **Layout**:
  - Transparent header with back button (left) and "Atla" skip button (right)
  - Scrollable grid of grade buttons (3 columns on phones, 4 on tablets)
  - Floating "Devam Et" button at bottom
- **Safe Area**: Top: insets.top + Spacing.xl, Bottom: insets.bottom + Spacing.xl
- **Components**: Large pill-shaped grade buttons with number and grade range label

### 2. Path View (Main Tab)
- **Purpose**: Navigate subjects and units, see learning progress
- **Layout**:
  - Custom header with subject selector (horizontal scroll of subject pills)
  - Scrollable vertical path with unit nodes
  - Bottom tab bar (3 tabs)
- **Safe Area**: Top: insets.top + Spacing.xl, Bottom: tabBarHeight + Spacing.xl
- **Components**: 
  - Subject pill selector (sticky below status bar)
  - Unit nodes: circular with icon, title below, lock/check state
  - Connecting path line between nodes (curved, colored)
- **Empty State**: "Henüz ders yok" with learning illustration

### 3. Topic Slides (Modal)
- **Purpose**: Short educational content before practice
- **Layout**:
  - Custom transparent header with progress bar and close button (right)
  - Swipeable slide content (card-based)
  - "Devam" button fixed at bottom (not floating - part of card)
- **Safe Area**: Top: headerHeight + Spacing.xl, Bottom: insets.bottom + Spacing.xl
- **Components**: 
  - Progress dots/bar at top
  - Content card with text, bullet points, simple diagrams
  - Primary action button in card footer

### 4. Practice Session (Modal)
- **Purpose**: Answer questions with instant feedback
- **Layout**:
  - Transparent header with progress bar and close (with confirmation alert)
  - Scrollable question card
  - Answer options as tappable cards
  - Feedback panel slides up after selection
- **Safe Area**: Top: headerHeight + Spacing.xl, Bottom: insets.bottom + Spacing.xl
- **Components**:
  - Question card with number indicator
  - Multiple choice buttons (full width, stacked)
  - Feedback card (green/red background, explanation, "Devam" button)

### 5. Results (Modal)
- **Purpose**: Celebrate completion, show score
- **Layout**:
  - Transparent header with close button
  - Centered content area with celebration illustration
  - Stats cards (correct answers, time, XP earned)
  - "Yola Devam Et" button at bottom
- **Safe Area**: Top: headerHeight + Spacing.xl, Bottom: insets.bottom + Spacing.xl

### 6. Progress Tab
- **Purpose**: View stats, streaks, achievements
- **Layout**:
  - Default header with "İlerleme" title
  - Scrollable content: streak counter, subject progress rings, recent activity
- **Safe Area**: Top: Spacing.xl, Bottom: tabBarHeight + Spacing.xl
- **Empty State**: "Öğrenmeye başla" with stats illustration

### 7. Profile Tab
- **Purpose**: User customization and settings
- **Layout**:
  - Default header with "Profil" title and settings icon (right)
  - Scrollable form: avatar, name, grade selector, theme toggle
- **Safe Area**: Top: Spacing.xl, Bottom: tabBarHeight + Spacing.xl
- **Components**: Avatar selector, text input, grade dropdown, toggle switches

---

## Color Palette

**Primary**: #FF6B35 (Vibrant orange - energetic, approachable)  
**Secondary**: #FFC93C (Warm yellow - achievements, highlights)  
**Accent**: #6BCF7F (Fresh green - correct answers, progress)  
**Error**: #FF5252 (Bright red - incorrect answers)  

**Background**: #FFFFFF  
**Surface**: #F8F9FA (Light gray - cards, panels)  
**Surface Dark**: #E9ECEF (Subtle borders, dividers)  

**Text Primary**: #1A1A1A  
**Text Secondary**: #6B7280  
**Text Disabled**: #9CA3AF  

**Subject Theme Colors** (for path trails):
- Math: #4A90E2
- Science: #9B59B6
- Turkish: #E74C3C
- English: #16A085

---

## Typography

**Font**: **Nunito** (Google Font - friendly, highly legible, works across age groups)

**Type Scale**:
- **Hero**: Nunito Bold, 32px (onboarding headlines)
- **H1**: Nunito Bold, 24px (screen titles)
- **H2**: Nunito SemiBold, 20px (section headers)
- **Body**: Nunito Regular, 16px (content, questions)
- **Caption**: Nunito Regular, 14px (labels, metadata)
- **Button**: Nunito Bold, 16px (CTAs)

**Age Adaptations**:
- Grades 1-4: Increase body to 18px, buttons to 18px
- Grades 9-12: Keep as specified (tighter spacing acceptable)

---

## Assets to Generate

1. **icon.png** - App icon: Colorful book/path hybrid symbol  
   WHERE: Device home screen

2. **splash-icon.png** - Same as icon but optimized for splash  
   WHERE: App launch screen

3. **onboarding-welcome.png** - Friendly illustration of diverse students with books/devices  
   WHERE: Welcome screen (first onboarding slide)

4. **empty-path.png** - Illustration of an empty winding path with question mark  
   WHERE: Path view when no subjects loaded

5. **empty-progress.png** - Illustration of empty chart/graph with encouraging character  
   WHERE: Progress tab before any activity

6. **celebration-complete.png** - Confetti/trophy illustration (not emoji-like)  
   WHERE: Results screen after completing practice

7. **avatar-1.png to avatar-6.png** - Six diverse student avatars (different ages, genders, styles)  
   WHERE: Profile screen avatar selector

8. **unit-locked.png** - Simple lock icon illustration  
   WHERE: Path view on locked unit nodes

**Visual Style for Assets**: Flat illustration style with rounded shapes, using the primary color palette. Avoid overly detailed or realistic imagery. Keep backgrounds transparent.

---

## Visual Design Notes

- All buttons use rounded corners (radius: 12px for large buttons, 8px for small)
- Cards have subtle elevation (shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.08, shadowRadius: 4)
- Floating action buttons use specified shadow: shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.10, shadowRadius: 2
- Tab bar icons: Use Feather icons from @expo/vector-icons (home, bar-chart-2, user)
- Pressed states: Reduce opacity to 0.7 on touchables
- Success/error feedback uses full-width colored panels (not just borders)
- Progress bars: 4px height, rounded ends, primary color fill