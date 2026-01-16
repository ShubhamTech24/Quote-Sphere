import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from "react";
import * as Haptics from "expo-haptics";
import type { Collection } from "@shared/schema";
import * as storage from "@/lib/storage";

interface CollectionsContextType {
  collections: Collection[];
  isLoading: boolean;
  createCollection: (name: string) => Promise<Collection>;
  updateCollection: (
    id: string,
    updates: Partial<Collection>
  ) => Promise<void>;
  deleteCollection: (id: string) => Promise<void>;
  addQuoteToCollection: (collectionId: string, quoteId: string) => Promise<void>;
  removeQuoteFromCollection: (
    collectionId: string,
    quoteId: string
  ) => Promise<void>;
  refreshCollections: () => Promise<void>;
}

const CollectionsContext = createContext<CollectionsContextType | undefined>(
  undefined
);

export function CollectionsProvider({ children }: { children: ReactNode }) {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadCollections = useCallback(async () => {
    try {
      const storedCollections = await storage.getCollections();
      setCollections(storedCollections);
    } catch (error) {
      console.error("Failed to load collections:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCollections();
  }, [loadCollections]);

  const createCollection = useCallback(
    async (name: string): Promise<Collection> => {
      const newCollection = await storage.createCollection(name);
      setCollections((prev) => [...prev, newCollection]);
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      return newCollection;
    },
    []
  );

  const updateCollection = useCallback(
    async (id: string, updates: Partial<Collection>): Promise<void> => {
      const updated = await storage.updateCollection(id, updates);
      if (updated) {
        setCollections((prev) =>
          prev.map((c) => (c.id === id ? updated : c))
        );
      }
    },
    []
  );

  const deleteCollection = useCallback(async (id: string): Promise<void> => {
    await storage.deleteCollection(id);
    setCollections((prev) => prev.filter((c) => c.id !== id));
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  }, []);

  const addQuoteToCollection = useCallback(
    async (collectionId: string, quoteId: string): Promise<void> => {
      await storage.addQuoteToCollection(collectionId, quoteId);
      setCollections((prev) =>
        prev.map((c) =>
          c.id === collectionId
            ? {
                ...c,
                quoteIds: [...c.quoteIds, quoteId],
                updatedAt: new Date().toISOString(),
              }
            : c
        )
      );
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    },
    []
  );

  const removeQuoteFromCollection = useCallback(
    async (collectionId: string, quoteId: string): Promise<void> => {
      await storage.removeQuoteFromCollection(collectionId, quoteId);
      setCollections((prev) =>
        prev.map((c) =>
          c.id === collectionId
            ? {
                ...c,
                quoteIds: c.quoteIds.filter((id) => id !== quoteId),
                updatedAt: new Date().toISOString(),
              }
            : c
        )
      );
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    },
    []
  );

  const refreshCollections = useCallback(async () => {
    await loadCollections();
  }, [loadCollections]);

  return (
    <CollectionsContext.Provider
      value={{
        collections,
        isLoading,
        createCollection,
        updateCollection,
        deleteCollection,
        addQuoteToCollection,
        removeQuoteFromCollection,
        refreshCollections,
      }}
    >
      {children}
    </CollectionsContext.Provider>
  );
}

export function useCollections() {
  const context = useContext(CollectionsContext);
  if (context === undefined) {
    throw new Error(
      "useCollections must be used within a CollectionsProvider"
    );
  }
  return context;
}
