import React from "react";
import { Pressable, Text, ViewStyle } from "react-native";
import { useTheme } from "../../context/ThemeContext";
import { styles } from "./Button.styles";

type Props = {
  label: string;
  onPress: () => void;
  variant?: "primary" | "danger" | "ghost";
  disabled?: boolean;
  style?: ViewStyle;
};

export default function Button({
  label,
  onPress,
  variant = "primary",
  disabled,
  style,
}: Props) {
  const { palette } = useTheme();

  const backgroundColor =
    variant === "primary"
      ? palette.primary
      : variant === "danger"
      ? palette.danger
      : palette.inputBg;

  const borderColor =
    variant === "ghost" ? palette.border : "transparent";

  const textColor =
    variant === "ghost" ? palette.text : palette.primaryText;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.btn,
        {
          backgroundColor,
          borderColor,
          opacity: disabled ? 1 : pressed ? 0.9 : 1,
        },
        style,
      ]}
    >
      <Text style={[styles.label, { color: textColor }]}>{label}</Text>
    </Pressable>
  );
}