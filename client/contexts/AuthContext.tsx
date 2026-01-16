import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from "react";
import type { User } from "@shared/schema";
import * as storage from "@/lib/storage";

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (
    email: string,
    password: string,
    name: string
  ) => Promise<boolean>;
  logout: () => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const storedUser = await storage.getUser();
      setUser(storedUser);
    } catch (error) {
      console.error("Failed to load user:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = useCallback(
    async (email: string, password: string): Promise<boolean> => {
      try {
        const newUser: User = {
          id: Date.now().toString(),
          email,
          username: email.split("@")[0],
          password,
          name: email.split("@")[0],
          createdAt: new Date().toISOString(),
        };
        await storage.setUser(newUser);
        setUser(newUser);
        return true;
      } catch (error) {
        console.error("Login failed:", error);
        return false;
      }
    },
    []
  );

  const signup = useCallback(
    async (
      email: string,
      password: string,
      name: string
    ): Promise<boolean> => {
      try {
        const newUser: User = {
          id: Date.now().toString(),
          email,
          username: email.split("@")[0],
          password,
          name,
          createdAt: new Date().toISOString(),
        };
        await storage.setUser(newUser);
        setUser(newUser);
        return true;
      } catch (error) {
        console.error("Signup failed:", error);
        return false;
      }
    },
    []
  );

  const logout = useCallback(async () => {
    try {
      await storage.clearUser();
      setUser(null);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  }, []);

  const updateProfile = useCallback(
    async (updates: Partial<User>) => {
      if (!user) return;
      const updatedUser = { ...user, ...updates };
      await storage.setUser(updatedUser);
      setUser(updatedUser);
    },
    [user]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        signup,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
