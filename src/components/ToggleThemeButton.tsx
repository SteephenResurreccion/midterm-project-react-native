import React from "react";
import { Pressable, Text } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { styles } from "./ToggleThemeButton.styles";

export default function ToggleThemeButton() {
  const { theme, toggleTheme, palette } = useTheme();

  return (
    <Pressable
      onPress={toggleTheme}
      style={[styles.btn, { borderColor: palette.border, backgroundColor: palette.card }]}
    >
      <Text style={{ color: palette.text, fontWeight: "800" }}>
        {theme === "dark" ? "☼" : "☾"}
      </Text>
    </Pressable>
  );
}