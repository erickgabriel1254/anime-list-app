import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#2563eb",
        tabBarInactiveTintColor: "#64748b",
        headerShown: true,
        tabBarIconStyle: { display: "none" },
        tabBarLabelPosition: "below-icon",
        tabBarStyle: {
          height: 85,
          paddingBottom: 8,
          paddingTop: 5,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Animes",
          tabBarIcon: () => null,
        }}
      />

      <Tabs.Screen
        name="create"
        options={{
          title: "Crear",
          tabBarIcon: () => null,
        }}
      />
    </Tabs>
  );
}