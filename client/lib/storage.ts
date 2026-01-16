import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Quote, Collection, UserSettings, User } from "@shared/schema";

const STORAGE_KEYS = {
  USER: "@quotify/user",
  FAVORITES: "@quotify/favorites",
  COLLECTIONS: "@quotify/collections",
  SETTINGS: "@quotify/settings",
  ONBOARDING_COMPLETE: "@quotify/onboarding_complete",
  DAILY_QUOTE_DATE: "@quotify/daily_quote_date",
  DAILY_QUOTE_ID: "@quotify/daily_quote_id",
} as const;

export async function getUser(): Promise<User | null> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.USER);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export async function setUser(user: User): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
}

export async function clearUser(): Promise<void> {
  await AsyncStorage.removeItem(STORAGE_KEYS.USER);
}

export async function getFavorites(): Promise<string[]> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.FAVORITES);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export async function setFavorites(favorites: string[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
}

export async function toggleFavorite(quoteId: string): Promise<boolean> {
  const favorites = await getFavorites();
  const index = favorites.indexOf(quoteId);
  if (index > -1) {
    favorites.splice(index, 1);
    await setFavorites(favorites);
    return false;
  } else {
    favorites.push(quoteId);
    await setFavorites(favorites);
    return true;
  }
}

export async function getCollections(): Promise<Collection[]> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.COLLECTIONS);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export async function setCollections(collections: Collection[]): Promise<void> {
  await AsyncStorage.setItem(
    STORAGE_KEYS.COLLECTIONS,
    JSON.stringify(collections)
  );
}

export async function createCollection(name: string): Promise<Collection> {
  const collections = await getCollections();
  const newCollection: Collection = {
    id: Date.now().toString(),
    name,
    quoteIds: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  collections.push(newCollection);
  await setCollections(collections);
  return newCollection;
}

export async function updateCollection(
  id: string,
  updates: Partial<Collection>
): Promise<Collection | null> {
  const collections = await getCollections();
  const index = collections.findIndex((c) => c.id === id);
  if (index === -1) return null;
  collections[index] = {
    ...collections[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  await setCollections(collections);
  return collections[index];
}

export async function deleteCollection(id: string): Promise<void> {
  const collections = await getCollections();
  const filtered = collections.filter((c) => c.id !== id);
  await setCollections(filtered);
}

export async function addQuoteToCollection(
  collectionId: string,
  quoteId: string
): Promise<void> {
  const collections = await getCollections();
  const collection = collections.find((c) => c.id === collectionId);
  if (collection && !collection.quoteIds.includes(quoteId)) {
    collection.quoteIds.push(quoteId);
    collection.updatedAt = new Date().toISOString();
    await setCollections(collections);
  }
}

export async function removeQuoteFromCollection(
  collectionId: string,
  quoteId: string
): Promise<void> {
  const collections = await getCollections();
  const collection = collections.find((c) => c.id === collectionId);
  if (collection) {
    collection.quoteIds = collection.quoteIds.filter((id) => id !== quoteId);
    collection.updatedAt = new Date().toISOString();
    await setCollections(collections);
  }
}

export async function getSettings(): Promise<UserSettings> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.SETTINGS);
    return data
      ? JSON.parse(data)
      : {
          theme: "system",
          accentColor: "gold",
          fontSize: "medium",
          notificationsEnabled: false,
        };
  } catch {
    return {
      theme: "system",
      accentColor: "gold",
      fontSize: "medium",
      notificationsEnabled: false,
    };
  }
}

export async function setSettings(settings: UserSettings): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
}

export async function isOnboardingComplete(): Promise<boolean> {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.ONBOARDING_COMPLETE);
    return data === "true";
  } catch {
    return false;
  }
}

export async function setOnboardingComplete(): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEYS.ONBOARDING_COMPLETE, "true");
}

export async function getDailyQuote(): Promise<{
  date: string;
  quoteId: string;
} | null> {
  try {
    const date = await AsyncStorage.getItem(STORAGE_KEYS.DAILY_QUOTE_DATE);
    const quoteId = await AsyncStorage.getItem(STORAGE_KEYS.DAILY_QUOTE_ID);
    if (date && quoteId) {
      return { date, quoteId };
    }
    return null;
  } catch {
    return null;
  }
}

export async function setDailyQuote(quoteId: string): Promise<void> {
  const today = new Date().toDateString();
  await AsyncStorage.setItem(STORAGE_KEYS.DAILY_QUOTE_DATE, today);
  await AsyncStorage.setItem(STORAGE_KEYS.DAILY_QUOTE_ID, quoteId);
}

export async function clearAllData(): Promise<void> {
  const keys = Object.values(STORAGE_KEYS);
  await AsyncStorage.multiRemove(keys);
}
