import { Stack } from "expo-router";
import { initializeDatabase } from "../database/database";

initializeDatabase();

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="edit/[id]" options={{ title: "Editar anime" }} />
    </Stack>
  );
}