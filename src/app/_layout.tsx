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
        name="breakfast"
        options={{
          title: "🍳 Завтрак",
        }}
      />

      <Stack.Screen
        name="lunch"
        options={{
          title: "🍲 Обед",
        }}
      />

      <Stack.Screen
        name="snack"
        options={{
          title: "🍎 Снек",
        }}
      />

      <Stack.Screen
        name="dinner"
        options={{
          title: "🍽️ Ужин",
        }}
      />
    </Stack>
  );
}