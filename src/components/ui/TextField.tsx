import React from "react";
import { Text, TextInput, View } from "react-native";
import { useTheme } from "../../context/ThemeContext";
import { styles } from "./TextField.styles";

type Props = {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  keyboardType?: "default" | "email-address" | "phone-pad";
  multiline?: boolean;
  error?: string;
};

export default function TextField({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = "default",
  multiline,
  error,
}: Props) {
  const { palette } = useTheme();

  return (
    <View style={styles.wrap}>
      <Text style={[styles.label, { color: palette.text }]}>{label}</Text>

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={palette.muted}
        keyboardType={keyboardType}
        autoCapitalize="none"
        style={[
          styles.input,
          {
            backgroundColor: palette.inputBg,
            borderColor: error ? palette.danger : palette.border,
            color: palette.text,
            height: multiline ? 110 : 44,
          },
        ]}
        multiline={multiline}
        textAlignVertical={multiline ? "top" : "center"}
      />

      {!!error && <Text style={[styles.error, { color: palette.danger }]}>{error}</Text>}
    </View>
  );
}