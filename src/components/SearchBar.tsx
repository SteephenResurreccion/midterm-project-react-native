import React from "react";
import { TextInput, View } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { styles } from "./SearchBar.styles";

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search by title, company, location...",
}: {
  value: string;
  onChange: (t: string) => void;
  placeholder?: string;
}) {
  const { palette } = useTheme();

  return (
    <View style={[styles.wrap, { borderColor: palette.border, backgroundColor: palette.inputBg }]}>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={palette.muted}
        style={[styles.input, { color: palette.text }]}
        autoCapitalize="none"
      />
    </View>
  );
}