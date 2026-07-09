import { StyleSheet, Text, type StyleProp, type TextStyle } from "react-native";

interface ScreenTitleProps {
  children: string;
  size?: "medium" | "large";
  style?: StyleProp<TextStyle>;
}

export function ScreenTitle({
  children,
  size = "large",
  style,
}: ScreenTitleProps) {
  return (
    <Text style={[styles.title, styles[size], style]}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  title: {
    fontWeight: "700",
    textAlign: "center",
  },

  medium: {
    fontSize: 28,
  },

  large: {
    fontSize: 32,
  },
});
