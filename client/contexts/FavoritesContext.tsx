import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from "react";
import * as Haptics from "expo-haptics";
import * as storage from "@/lib/storage";

interface FavoritesContextType {
  favorites: string[];
  isLoading: boolean;
  isFavorite: (quoteId: string) => boolean;
  toggleFavorite: (quoteId: string) => Promise<void>;
  refreshFavorites: () => Promise<void>;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(
  undefined
);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadFavorites = useCallback(async () => {
    try {
      const storedFavorites = await storage.getFavorites();
      setFavorites(storedFavorites);
    } catch (error) {
      console.error("Failed to load favorites:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFavorites();
  }, [loadFavorites]);

  const isFavorite = useCallback(
    (quoteId: string): boolean => {
      return favorites.includes(quoteId);
    },
    [favorites]
  );

  const toggleFavorite = useCallback(
    async (quoteId: string): Promise<void> => {
      try {
        const isNowFavorite = await storage.toggleFavorite(quoteId);
        if (isNowFavorite) {
          setFavorites((prev) => [...prev, quoteId]);
          await Haptics.notificationAsync(
            Haptics.NotificationFeedbackType.Success
          );
        } else {
          setFavorites((prev) => prev.filter((id) => id !== quoteId));
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
      } catch (error) {
        console.error("Failed to toggle favorite:", error);
      }
    },
    []
  );

  const refreshFavorites = useCallback(async () => {
    await loadFavorites();
  }, [loadFavorites]);

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        isLoading,
        isFavorite,
        toggleFavorite,
        refreshFavorites,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
}
