import { DefaultTheme, DarkTheme, Theme } from "@react-navigation/native";
import { AppThemeMode, colors } from "./colors";

export function buildNavigationTheme(mode: AppThemeMode): Theme {
  const base = mode === "dark" ? DarkTheme : DefaultTheme;
  const c = colors[mode];

  return {
    ...base,
    colors: {
      ...base.colors,
      background: c.bg,
      card: c.tabBg,
      text: c.text,
      border: c.border,
      primary: c.primary,
      notification: c.primary,
    },
  };
}