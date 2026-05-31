'use client';

import { createContext, useContext, useEffect, useState } from "react";

type ThemeMode = "light" | "dark" | "system";
type ThemeColor = "blue" | "green" | "purple" | "indigo" | "pink";

interface ThemeContextType {
  themeMode: ThemeMode;
  setThemeMode: (themeMode: ThemeMode) => void;
  themeColor: ThemeColor;
  setThemeColor: (themeColor: ThemeColor) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Get theme from localStorage or system preference
  const getStoredThemeMode = (): ThemeMode => {
    // Check if we are in the browser
    if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
      const stored = window.localStorage.getItem("themeMode");
      if (stored === "light" || stored === "dark" || stored === "system") {
        return stored as ThemeMode;
      }
    }
    return "system"; // default to system preference
  };

  const getStoredThemeColor = (): ThemeColor => {
    // Check if we are in the browser
    if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
      const stored = window.localStorage.getItem("themeColor");
      if (["blue", "green", "purple", "indigo", "pink"].includes(stored)) {
        return stored as ThemeColor;
      }
    }
    return "blue"; // default color
  };

  const [themeMode, setThemeMode] = useState<ThemeMode>(getStoredThemeMode);
  const [themeColor, setThemeColor] = useState<ThemeColor>(getStoredThemeColor);

  // Update the theme whenever the theme state changes
  useEffect(() => {
    const html = window.document.documentElement;
    
    // Handle dark mode
    let effectiveThemeMode = themeMode;
    if (themeMode === "system") {
      effectiveThemeMode = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    }

    // Apply the theme class to the html element
    if (effectiveThemeMode === "dark") {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }

    // Apply the color theme
    // Remove any existing color theme classes
    html.classList.remove("theme-blue", "theme-green", "theme-purple", "theme-indigo", "theme-pink");
    // Add the selected color theme
    html.classList.add(`theme-${themeColor}`);

    // Save preferences to localStorage (except for system mode)
    if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
      if (themeMode !== "system") {
        window.localStorage.setItem("themeMode", themeMode);
      }
      window.localStorage.setItem("themeColor", themeColor);
    }
  }, [themeMode, themeColor]);

  return (
    <ThemeContext.Provider value={{ themeMode, setThemeMode, themeColor, setThemeColor }}>
      {children}
    </ThemeContext.Provider>
  );
}