import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { AppThemeMode, colors } from "../theme/colors";
import { STORAGE_KEYS } from "../storage/storageKeys";
import { getJson, setJson } from "../storage/storage";

type ThemeContextValue = {
  theme: AppThemeMode;
  palette: typeof colors.light;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<AppThemeMode>("light");

  useEffect(() => {
    (async () => {
      const saved = await getJson<AppThemeMode>(STORAGE_KEYS.THEME);
      if (saved === "light" || saved === "dark") setTheme(saved);
    })();
  }, []);

  const value = useMemo<ThemeContextValue>(() => {
    const palette = colors[theme];

    const toggleTheme = () => {
      setTheme((prev) => {
        const next: AppThemeMode = prev === "light" ? "dark" : "light";
        setJson(STORAGE_KEYS.THEME, next).catch(() => {});
        return next;
      });
    };

    return { theme, palette, toggleTheme };
  }, [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}