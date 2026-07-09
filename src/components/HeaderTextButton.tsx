import { Pressable, StyleSheet, Text } from "react-native";

interface HeaderTextButtonProps {
  title: string;
  color?: string;
  onPress: () => void;
}

export function HeaderTextButton({
  title,
  color = "#FF8C42",
  onPress,
}: HeaderTextButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.buttonPressed,
      ]}
    >
      <Text style={[styles.text, { color }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingRight: 12,
    paddingVertical: 8,
  },

  buttonPressed: {
    opacity: 0.6,
  },

  text: {
    fontSize: 16,
    fontWeight: "600",
  },
});
