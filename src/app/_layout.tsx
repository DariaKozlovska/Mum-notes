import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerTitleAlign: "center",
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Мамин блокнот",
        }}
      />

      <Stack.Screen
        name="[category]"
        options={{
          title: "Рецепты",
        }}
      />
    </Stack>
  );
}
