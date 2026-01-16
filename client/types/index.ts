import { CategoryId } from "@/constants/theme";

export interface Quote {
  id: string;
  text: string;
  author: string;
  category: CategoryId;
  isFavorite?: boolean;
}

export interface Collection {
  id: string;
  name: string;
  quoteIds: string[];
  createdAt: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUri?: string;
}

export interface UserSettings {
  isDarkMode: boolean | null;
  accentColorIndex: number;
  fontSizeScale: number;
  notificationTime: string;
  notificationsEnabled: boolean;
}

export interface AppState {
  user: UserProfile | null;
  settings: UserSettings;
  favorites: string[];
  collections: Collection[];
  dailyQuoteId: string | null;
  dailyQuoteDate: string | null;
  hasSeenOnboarding: boolean;
}
