import type { PropsWithChildren } from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";

interface ScreenContainerProps extends PropsWithChildren {
  centered?: boolean;
  backgroundColor?: string;
  style?: StyleProp<ViewStyle>;
}

export function ScreenContainer({
  children,
  centered = false,
  backgroundColor = "#FFF8F0",
  style,
}: ScreenContainerProps) {
  return (
    <View
      style={[
        styles.container,
        centered && styles.centered,
        { backgroundColor },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  centered: {
    alignItems: "center",
    justifyContent: "center",
  },
});
