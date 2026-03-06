import React from "react";
import { Pressable, Text } from "react-native";
import { styles } from "./Chip.styles";
import { useTheme } from "../../context/ThemeContext";

type Props = {
  label: string;
  active?: boolean;
  onPress?: () => void;
};

export default function Chip({ label, active, onPress }: Props) {
  const { palette } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        {
          backgroundColor: active ? palette.primary : palette.chipBg,
          borderColor: active ? palette.primary : palette.border,
        },
      ]}
    >
      <Text style={[styles.label, { color: active ? palette.primaryText : palette.text }]}>
        {label}
      </Text>
    </Pressable>
  );
}