import { Platform } from "react-native";

export const Colors = {
  light: {
    text: "#1A1A2E",
    textSecondary: "#6B6B7A",
    buttonText: "#FFFFFF",
    tabIconDefault: "#6B6B7A",
    tabIconSelected: "#C5A572",
    link: "#C5A572",
    accent: "#C5A572",
    primary: "#1A1A2E",
    success: "#4CAF50",
    error: "#E53935",
    backgroundRoot: "#FFFFFF",
    backgroundDefault: "#F8F8FA",
    backgroundSecondary: "#F0F0F2",
    backgroundTertiary: "#E8E8EA",
    cardGradientStart: "#C5A572",
    cardGradientEnd: "#F8F8FA",
    categoryPill: "rgba(197, 165, 114, 0.15)",
    categoryPillText: "#C5A572",
    border: "#E8E8EA",
    inputBackground: "#F8F8FA",
  },
  dark: {
    text: "#E8E8EA",
    textSecondary: "#9A9AA8",
    buttonText: "#1A1A2E",
    tabIconDefault: "#9A9AA8",
    tabIconSelected: "#C5A572",
    link: "#C5A572",
    accent: "#C5A572",
    primary: "#E8E8EA",
    success: "#66BB6A",
    error: "#EF5350",
    backgroundRoot: "#0F0F1E",
    backgroundDefault: "#1F1F2E",
    backgroundSecondary: "#2A2A3A",
    backgroundTertiary: "#353545",
    cardGradientStart: "#C5A572",
    cardGradientEnd: "#1F1F2E",
    categoryPill: "rgba(197, 165, 114, 0.2)",
    categoryPillText: "#C5A572",
    border: "#353545",
    inputBackground: "#1F1F2E",
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  "4xl": 40,
  "5xl": 48,
  "6xl": 64,
  inputHeight: 52,
  buttonHeight: 52,
};

export const BorderRadius = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  "2xl": 32,
  "3xl": 40,
  full: 9999,
};

export const Typography = {
  h1: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: "700" as const,
  },
  h2: {
    fontSize: 28,
    lineHeight: 36,
    fontWeight: "700" as const,
  },
  h3: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: "600" as const,
  },
  h4: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: "600" as const,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "400" as const,
  },
  small: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "400" as const,
  },
  link: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "500" as const,
  },
  quote: {
    fontSize: 24,
    lineHeight: 36,
    fontWeight: "500" as const,
  },
  quoteSmall: {
    fontSize: 20,
    lineHeight: 30,
    fontWeight: "500" as const,
  },
  quoteLarge: {
    fontSize: 28,
    lineHeight: 42,
    fontWeight: "500" as const,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "Inter_400Regular",
    sansMedium: "Inter_500Medium",
    sansSemiBold: "Inter_600SemiBold",
    sansBold: "Inter_700Bold",
    serif: "PlayfairDisplay_500Medium",
    serifSemiBold: "PlayfairDisplay_600SemiBold",
    serifBold: "PlayfairDisplay_700Bold",
  },
  default: {
    sans: "Inter_400Regular",
    sansMedium: "Inter_500Medium",
    sansSemiBold: "Inter_600SemiBold",
    sansBold: "Inter_700Bold",
    serif: "PlayfairDisplay_500Medium",
    serifSemiBold: "PlayfairDisplay_600SemiBold",
    serifBold: "PlayfairDisplay_700Bold",
  },
  web: {
    sans: "Inter_400Regular, system-ui, -apple-system, sans-serif",
    sansMedium: "Inter_500Medium, system-ui, sans-serif",
    sansSemiBold: "Inter_600SemiBold, system-ui, sans-serif",
    sansBold: "Inter_700Bold, system-ui, sans-serif",
    serif: "PlayfairDisplay_500Medium, Georgia, serif",
    serifSemiBold: "PlayfairDisplay_600SemiBold, Georgia, serif",
    serifBold: "PlayfairDisplay_700Bold, Georgia, serif",
  },
});

export const Shadows = {
  card: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  fab: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
};

export const Categories = [
  { id: "motivation", label: "Motivation", icon: "zap" },
  { id: "love", label: "Love", icon: "heart" },
  { id: "success", label: "Success", icon: "award" },
  { id: "wisdom", label: "Wisdom", icon: "book-open" },
  { id: "humor", label: "Humor", icon: "smile" },
] as const;

export type CategoryId = (typeof Categories)[number]["id"];
