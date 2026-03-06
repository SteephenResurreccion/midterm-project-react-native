export type AppThemeMode = "light" | "dark";

export const colors = {
  light: {
    bg: "#F4F1EC",
    card: "#E5DFD7",
    text: "#171717",
    muted: "#626A6D",
    border: "#BFC5C7",
    primary: "#6B4A2E",
    primaryText: "#F7F4EF",
    danger: "#B44E4E",
    success: "#4E6F5F",
    inputBg: "#FFFFFF",
    chipBg: "#D9D3CB",
    tabBg: "#EEE9E2",
  },
  dark: {
    bg: "#111418",
    card: "#1E2428",
    text: "#ECE7E0",
    muted: "#9BA2A5",
    border: "#687176",
    primary: "#6B4A2E",
    primaryText: "#F5EFE7",
    danger: "#D06A6A",
    success: "#6F9A84",
    inputBg: "#171C20",
    chipBg: "#252D32",
    tabBg: "#151A1E",
  },
} as const;