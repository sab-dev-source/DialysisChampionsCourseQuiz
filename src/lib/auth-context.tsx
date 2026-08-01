"use client";
import { createContext, useContext, useEffect, useState, useCallback } from "react";

export type LearningTrack = "none" | "video" | "audio" | "ebook" | "bundle";

export interface UserAccess {
  isAuthenticated: boolean;
  userName: string;
  userEmail: string;
  unlockedTrack: LearningTrack;
  xp: number;
  level: number;
  streakDays: number;
  achievements: string[];
  joinedAt: string | null;
}

interface AuthContextValue {
  user: UserAccess;
  simulateCheckout: (name: string, email: string, track: LearningTrack) => void;
  logout: () => void;
  addXP: (amount: number) => void;
}

const defaultUser: UserAccess = {
  isAuthenticated: false,
  userName: "",
  userEmail: "",
  unlockedTrack: "none",
  xp: 0,
  level: 1,
  streakDays: 0,
  achievements: [],
  joinedAt: null,
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STORAGE_KEY = "dialysis-academy:auth:v1";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserAccess>(defaultUser);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        try {
          setUser(JSON.parse(stored));
        } catch (e) {
          console.error("Failed to parse auth state", e);
        }
      }
    }
  }, []);

  const saveUser = (newUser: UserAccess) => {
    setUser(newUser);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
    }
  };

  const simulateCheckout = useCallback((name: string, email: string, track: LearningTrack) => {
    let xpGranted = 0;
    if (track === "video") xpGranted = 50;
    else if (track === "audio") xpGranted = 30;
    else if (track === "ebook") xpGranted = 20;
    else if (track === "bundle") xpGranted = 150;

    const newLevel = Math.floor(xpGranted / 100) + 1;

    saveUser({
      isAuthenticated: true,
      userName: name,
      userEmail: email,
      unlockedTrack: track,
      xp: xpGranted,
      level: newLevel,
      streakDays: 1,
      achievements: ["early_adopter"],
      joinedAt: new Date().toISOString(),
    });
  }, []);

  const logout = useCallback(() => {
    setUser(defaultUser);
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const addXP = useCallback((amount: number) => {
    setUser((prev) => {
      const newXP = prev.xp + amount;
      const newLevel = Math.floor(newXP / 100) + 1;
      const newUser = { ...prev, xp: newXP, level: newLevel };
      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
      }
      return newUser;
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, simulateCheckout, logout, addXP }}>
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

export const TRACK_NAMES: Record<LearningTrack, string> = {
  none: "No Access",
  video: "Video & Assessment Track",
  audio: "Audio Learning Experience", 
  ebook: "Clinical Handbook",
  bundle: "Master Clinician Bundle",
};

export const TRACK_PRICES: Record<LearningTrack, number> = {
  none: 0, video: 49, audio: 29, ebook: 19, bundle: 79
};
