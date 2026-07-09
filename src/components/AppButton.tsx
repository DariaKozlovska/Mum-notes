import type { ReactNode } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";

type AppButtonSize = "small" | "medium" | "large";

interface AppButtonProps extends Pick<PressableProps, "disabled" | "onPress"> {
  title: string;
  color?: string;
  textColor?: string;
  size?: AppButtonSize;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  style?: StyleProp<ViewStyle>;
}

export function AppButton({
  title,
  color = "#FFB84D",
  textColor = "#FFFFFF",
  size = "large",
  fullWidth = true,
  leftIcon,
  disabled,
  onPress,
  style,
}: AppButtonProps) {
  const selectedSize = sizeStyles[size];

  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        selectedSize.button,
        fullWidth && styles.fullWidth,
        { backgroundColor: color },
        disabled && styles.disabled,
        pressed && styles.pressed,
        style,
      ]}
    >
      {leftIcon}
      <Text style={[styles.text, selectedSize.text, { color: textColor }]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
  },

  fullWidth: {
    width: "100%",
  },

  smallButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },

  mediumButton: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },

  largeButton: {
    paddingHorizontal: 18,
    paddingVertical: 18,
  },

  text: {
    fontWeight: "600",
    textAlign: "center",
  },

  smallText: {
    fontSize: 14,
  },

  mediumText: {
    fontSize: 16,
  },

  largeText: {
    fontSize: 18,
  },

  disabled: {
    opacity: 0.5,
  },

  pressed: {
    opacity: 0.75,
  },
});

const sizeStyles = {
  small: {
    button: styles.smallButton,
    text: styles.smallText,
  },
  medium: {
    button: styles.mediumButton,
    text: styles.mediumText,
  },
  large: {
    button: styles.largeButton,
    text: styles.largeText,
  },
} satisfies Record<AppButtonSize, { button: ViewStyle; text: object }>;
