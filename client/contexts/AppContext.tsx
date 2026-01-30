import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getSubjectsForGrade, Subject } from "@/data/curriculum";

interface UserData {
  grade: number | null;
  displayName: string;
  avatarIndex: number;
  completedUnits: string[];
  xp: number;
  streak: number;
  lastActiveDate: string | null;
}

interface AppContextType {
  isOnboarded: boolean;
  userData: UserData;
  subjects: Subject[];
  selectedSubjectId: string | null;
  setGrade: (grade: number) => Promise<void>;
  setDisplayName: (name: string) => Promise<void>;
  setAvatarIndex: (index: number) => Promise<void>;
  setSelectedSubjectId: (id: string) => void;
  completeUnit: (unitId: string, earnedXp: number) => Promise<void>;
  updateStreak: () => Promise<void>;
  resetProgress: () => Promise<void>;
  isLoading: boolean;
}

const defaultUserData: UserData = {
  grade: null,
  displayName: "Öğrenci",
  avatarIndex: 0,
  completedUnits: [],
  xp: 0,
  streak: 0,
  lastActiveDate: null,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = "@bilgiyolu_user";

export function AppProvider({ children }: { children: ReactNode }) {
  const [userData, setUserData] = useState<UserData>(defaultUserData);
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isOnboarded = userData.grade !== null;
  const subjects = userData.grade ? getSubjectsForGrade(userData.grade) : [];

  useEffect(() => {
    loadUserData();
  }, []);

  useEffect(() => {
    if (subjects.length > 0 && !selectedSubjectId) {
      setSelectedSubjectId(subjects[0].id);
    }
  }, [subjects, selectedSubjectId]);

  const loadUserData = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setUserData({ ...defaultUserData, ...parsed });
      }
    } catch (error) {
      console.error("Failed to load user data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveUserData = async (data: UserData) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      setUserData(data);
    } catch (error) {
      console.error("Failed to save user data:", error);
    }
  };

  const setGrade = async (grade: number) => {
    const newData = { ...userData, grade };
    await saveUserData(newData);
  };

  const setDisplayName = async (name: string) => {
    const newData = { ...userData, displayName: name };
    await saveUserData(newData);
  };

  const setAvatarIndex = async (index: number) => {
    const newData = { ...userData, avatarIndex: index };
    await saveUserData(newData);
  };

  const completeUnit = async (unitId: string, earnedXp: number) => {
    if (userData.completedUnits.includes(unitId)) return;
    
    const newData = {
      ...userData,
      completedUnits: [...userData.completedUnits, unitId],
      xp: userData.xp + earnedXp,
    };
    await saveUserData(newData);
  };

  const updateStreak = async () => {
    const today = new Date().toDateString();
    const lastActive = userData.lastActiveDate;
    
    let newStreak = userData.streak;
    
    if (lastActive) {
      const lastDate = new Date(lastActive);
      const todayDate = new Date(today);
      const diffTime = todayDate.getTime() - lastDate.getTime();
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays === 1) {
        newStreak += 1;
      } else if (diffDays > 1) {
        newStreak = 1;
      }
    } else {
      newStreak = 1;
    }
    
    const newData = {
      ...userData,
      streak: newStreak,
      lastActiveDate: today,
    };
    await saveUserData(newData);
  };

  const resetProgress = async () => {
    await saveUserData(defaultUserData);
    setSelectedSubjectId(null);
  };

  return (
    <AppContext.Provider
      value={{
        isOnboarded,
        userData,
        subjects,
        selectedSubjectId,
        setGrade,
        setDisplayName,
        setAvatarIndex,
        setSelectedSubjectId,
        completeUnit,
        updateStreak,
        resetProgress,
        isLoading,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
}
