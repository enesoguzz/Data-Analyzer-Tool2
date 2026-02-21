import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface User {
  id: string;
  fullName: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (fullName: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_USERS_KEY = "@bilgiyolu_users";
const AUTH_SESSION_KEY = "@bilgiyolu_session";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadSession();
  }, []);

  const loadSession = async () => {
    try {
      const sessionStr = await AsyncStorage.getItem(AUTH_SESSION_KEY);
      if (sessionStr) {
        const session = JSON.parse(sessionStr);
        setUser(session);
      }
    } catch (err) {
      console.error("Oturum yüklenemedi:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const getStoredUsers = async (): Promise<Record<string, { id: string; fullName: string; email: string; password: string }>> => {
    try {
      const usersStr = await AsyncStorage.getItem(AUTH_USERS_KEY);
      return usersStr ? JSON.parse(usersStr) : {};
    } catch {
      return {};
    }
  };

  const register = async (fullName: string, email: string, password: string) => {
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedName = fullName.trim();

    if (!trimmedName || trimmedName.length < 2) {
      return { success: false, error: "Ad Soyad en az 2 karakter olmalıdır." };
    }
    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      return { success: false, error: "Geçerli bir e-posta adresi girin." };
    }
    if (!password || password.length < 4) {
      return { success: false, error: "Şifre en az 4 karakter olmalıdır." };
    }

    const users = await getStoredUsers();
    if (users[trimmedEmail]) {
      return { success: false, error: "Bu e-posta adresi zaten kayıtlı." };
    }

    const newUser = {
      id: `user_${Date.now()}`,
      fullName: trimmedName,
      email: trimmedEmail,
      password,
    };

    users[trimmedEmail] = newUser;
    await AsyncStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));

    const sessionUser: User = { id: newUser.id, fullName: newUser.fullName, email: newUser.email };
    await AsyncStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(sessionUser));
    setUser(sessionUser);

    return { success: true };
  };

  const login = async (email: string, password: string) => {
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedEmail) {
      return { success: false, error: "E-posta adresi girin." };
    }
    if (!password) {
      return { success: false, error: "Şifre girin." };
    }

    const users = await getStoredUsers();
    const storedUser = users[trimmedEmail];

    if (!storedUser) {
      return { success: false, error: "Bu e-posta adresi kayıtlı değil." };
    }
    if (storedUser.password !== password) {
      return { success: false, error: "Şifre yanlış." };
    }

    const sessionUser: User = { id: storedUser.id, fullName: storedUser.fullName, email: storedUser.email };
    await AsyncStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(sessionUser));
    setUser(sessionUser);

    return { success: true };
  };

  const logout = async () => {
    await AsyncStorage.removeItem(AUTH_SESSION_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
