import { Stack } from "expo-router";
import { initializeDatabase } from "../database/database";

initializeDatabase();

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="detail/[id]" options={{ title: "Detalle del anime" }} />
      <Stack.Screen name="edit/[id]" options={{ title: "Editar anime" }} />
      <Stack.Screen name="reviews/[id]" options={{ title: "Reseñas" }} />
    </Stack>
  );
}