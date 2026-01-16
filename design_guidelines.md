# Quote App Design Guidelines

## Brand Identity

**Purpose**: A curated daily companion for discovering, collecting, and sharing meaningful quotes.

**Aesthetic Direction**: Editorial/magazine-inspired
- Sophisticated typographic hierarchy
- Generous whitespace, breathing room
- Premium, refined materials
- Intentional color accents that support (not distract from) the words

**Memorable Element**: Quote cards feel like art prints - beautifully typeset quotes with subtle gradients and premium styling that make users want to share them.

## Navigation Architecture

**Root Navigation**: Tab Bar (4 tabs)
- **Discover** - Browse and search quotes
- **Collections** - Favorites and custom collections
- **Daily** - Quote of the day
- **Profile** - Settings, account, notifications

**Authentication**: Required
- Apple Sign-In (primary)
- Email/password (secondary)
- Include password reset flow
- Mock auth in prototype with local state

## Screen-by-Screen Specifications

### 1. Onboarding (Stack-only, one-time)
- 3 swipeable screens introducing key features
- Skip button (top-right)
- "Get Started" button on final screen → Login

### 2. Login/Signup
- Email/password fields
- Apple Sign-In button (prominent)
- "Forgot Password?" link
- "Don't have an account?" toggle
- Transparent header, scrollable form
- Submit button below form
- Safe area: top = insets.top + Spacing.xl, bottom = insets.bottom + Spacing.xl

### 3. Discover Tab (Home)
- **Header**: Transparent, search icon (right), filter icon (category selector)
- **Content**: Scrollable feed of quote cards (1 per screen height)
  - Swipe up/down to browse
  - Each card: quote text, author, category tag, favorite heart icon
  - Pull-to-refresh
- Empty state: empty-discover.png illustration
- Floating "+ Collection" FAB (bottom-right)
- Safe area: top = headerHeight + Spacing.xl, bottom = tabBarHeight + Spacing.xxl

### 4. Search/Filter Modal
- Search bar at top
- Category chips (Motivation, Love, Success, Wisdom, Humor)
- Author autocomplete list
- Results display as scrollable quote cards

### 5. Collections Tab
- **Header**: Default navigation, "+ New Collection" button (right)
- **Content**: 
  - "Favorites" section (always visible, shows heart-ed quotes)
  - Custom collections grid (2 columns)
  - Each collection shows preview of 3 quotes
- Empty state: empty-collections.png
- Safe area: top = Spacing.xl, bottom = tabBarHeight + Spacing.xl

### 6. Collection Detail
- **Header**: Collection name (editable), "..." menu (right) for edit/delete
- **Content**: Grid of quote cards (2 columns)
- Empty: "No quotes yet"
- Safe area: top = Spacing.xl, bottom = tabBarHeight + Spacing.xl

### 7. Daily Tab
- **Header**: Transparent with settings icon (right)
- **Content**: 
  - Large "Quote of the Day" card (centered, takes 70% screen height)
  - Date displayed above quote
  - Share button below
- Safe area: top = headerHeight + Spacing.xl, bottom = tabBarHeight + Spacing.xl

### 8. Quote Detail (Modal)
- Full-screen quote card
- Share icon (top-right)
- Favorite heart (bottom)
- Card style selector (bottom sheet with 3 templates)

### 9. Profile Tab
- **Header**: Default, "Settings" icon (right)
- **Content**: Scrollable
  - Avatar + name (editable)
  - Account stats (favorites count, collections count)
  - Theme selector
  - Font size slider
  - Notification time picker
  - Dark mode toggle
  - Log out button
- Safe area: top = Spacing.xl, bottom = tabBarHeight + Spacing.xl

### 10. Settings Screen
- Scrollable form
- Sections: Account, Appearance, Notifications, About
- Delete account nested under Account > Delete Account (confirmation alert)
- Safe area: top = Spacing.xl, bottom = insets.bottom + Spacing.xl

## Color Palette

**Primary**: #1A1A2E (Deep navy - sophistication)
**Accent**: #C5A572 (Warm gold - premium, editorial)
**Background**: #FFFFFF (Light), #0F0F1E (Dark)
**Surface**: #F8F8FA (Light), #1F1F2E (Dark)
**Text Primary**: #1A1A2E (Light), #E8E8EA (Dark)
**Text Secondary**: #6B6B7A (Light), #9A9AA8 (Dark)
**Success**: #4CAF50
**Error**: #E53935

## Typography

**Primary Font**: Playfair Display (serif, elegant - for quote text)
**Secondary Font**: Inter (sans-serif - UI, author names, body)

**Type Scale**:
- Display (quote cards): Playfair Display, 32pt, weight 600
- Title: Inter, 24pt, weight 700
- Headline: Inter, 20pt, weight 600
- Body: Inter, 16pt, weight 400
- Caption: Inter, 14pt, weight 400

## Visual Design

- **Icons**: Feather icons from @expo/vector-icons
- **Shadows**: Floating FAB only - shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.10, shadowRadius: 2
- **Touchable Feedback**: Subtle scale animation (0.98) on press
- **Quote Cards**: Soft gradient backgrounds (warm gold to cream), rounded corners (16px), generous padding
- **Category Tags**: Pill-shaped, accent color background with low opacity

## Assets to Generate

1. **icon.png** - App icon: Stylized quotation mark in gold on navy
2. **splash-icon.png** - Launch screen: Same as app icon
3. **empty-discover.png** - Empty discover feed (open book with floating quotes)
4. **empty-collections.png** - No collections yet (empty folder with heart)
5. **avatar-preset-1.png** - Default user avatar (abstract geometric pattern in gold)
6. **onboarding-1.png** - Discover quotes (magnifying glass over quotes)
7. **onboarding-2.png** - Save favorites (heart with bookmark)
8. **onboarding-3.png** - Daily inspiration (sunrise with quote bubble)
9. **card-template-1.png** - Quote card background (warm gradient)
10. **card-template-2.png** - Quote card background (minimal, cream)
11. **card-template-3.png** - Quote card background (bold navy with gold accent)

**WHERE USED**:
- icon.png, splash-icon.png: Device home, app launch
- empty-discover.png: Discover tab when no quotes
- empty-collections.png: Collections tab when empty
- avatar-preset-1.png: Default profile picture
- onboarding-1/2/3.png: Onboarding screens
- card-template-1/2/3.png: Quote card style selector