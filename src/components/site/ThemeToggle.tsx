'use client';

import { useTheme } from "@/context/theme-context";
import { Moon, Sun } from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuRadioGroup, DropdownMenuRadioItem } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { themeMode, setThemeMode, themeColor, setThemeColor } = useTheme();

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
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => {}} // Dropdown handles the click
          aria-label="Thèmes et modes de couleur"
          className="hover:bg-accent/10"
        >
          {getIcon()}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56 p-4">
        <DropdownMenuLabel className="text-sm font-medium mb-3">Mode</DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={themeMode}
          onValueChange={setThemeMode}
          className="mb-4"
        >
          <DropdownMenuItem value="system" className="flex items-center gap-2 px-2 py-1.5 rounded-sm">
            <span className="flex-1">Système</span>
          </DropdownMenuItem>
          <DropdownMenuItem value="light" className="flex items-center gap-2 px-2 py-1.5 rounded-sm">
            <span className="flex-1">Clair</span>
          </DropdownMenuItem>
          <DropdownMenuItem value="dark" className="flex items-center gap-2 px-2 py-1.5 rounded-sm">
            <span className="flex-1">Sombre</span>
          </DropdownMenuItem>
        </DropdownMenuRadioGroup>
        
        <DropdownMenuSeparator className="my-4" />
        
        <DropdownMenuLabel className="text-sm font-medium mb-3">Couleur</DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={themeColor}
          onValueChange={setThemeColor}
          className="space-y-2"
        >
          <DropdownMenuItem value="blue" className="flex items-center gap-2 px-2 py-2 rounded-sm">
            <div className="h-3 w-3 rounded bg-blue-600" />
            <span className="flex-1">Bleu</span>
          </DropdownMenuItem>
          <DropdownMenuItem value="green" className="flex items-center gap-2 px-2 py-2 rounded-sm">
            <div className="h-3 w-3 rounded bg-green-600" />
            <span className="flex-1">Vert</span>
          </DropdownMenuItem>
          <DropdownMenuItem value="purple" className="flex items-center gap-2 px-2 py-2 rounded-sm">
            <div className="h-3 w-3 rounded bg-purple-600" />
            <span className="flex-1">Violet</span>
          </DropdownMenuItem>
          <DropdownMenuItem value="indigo" className="flex items-center gap-2 px-2 py-2 rounded-sm">
            <div className="h-3 w-3 rounded bg-indigo-600" />
            <span className="flex-1">Indigo</span>
          </DropdownMenuItem>
          <DropdownMenuItem value="pink" className="flex items-center gap-2 px-2 py-2 rounded-sm">
            <div className="h-3 w-3 rounded bg-pink-600" />
            <span className="flex-1">Rose</span>
          </DropdownMenuItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}