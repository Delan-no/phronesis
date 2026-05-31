'use client';

import { useTheme } from "@/context/theme-context";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SimpleThemeToggle() {
  const { themeMode, setThemeMode } = useTheme();

  const toggleTheme = () => {
    setThemeMode((prev) => {
      if (prev === "light") return "dark";
      if (prev === "dark") return "light";
      return "light"; // default fallback
    });
  };

  const getIcon = () => {
    // Determine the effective mode for the icon
    let effectiveMode = themeMode;
    if (themeMode === "system") {
      // If we are on the server, we cannot check window, so we assume light mode for the icon during SSR.
      if (typeof window === 'undefined') {
        effectiveMode = "light";
      } else {
        effectiveMode = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      }
    }

    return effectiveMode === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />;
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label="Basculer entre le mode clair et sombre"
      className="hover:bg-accent/10 w-10 h-10 flex items-center justify-center"
    >
      {getIcon()}
    </Button>
  );
}