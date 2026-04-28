import { Stack } from "expo-router";
import { useThemeColors } from "@/hooks/use-theme-colors";

export default function InventoryLayout() {
  const c = useThemeColors();

  return (
    <Stack
      screenOptions={{
        headerStyle:      { backgroundColor: c.background },
        headerTintColor:  c.text,
        headerShadowVisible: false,
        headerBackTitle:  "Back",
        contentStyle:     { backgroundColor: c.background },
      }}
    >
      <Stack.Screen name="index" options={{ title: "Inventory" }} />
      <Stack.Screen name="[locationId]/index" options={{ title: "" }} />
      <Stack.Screen name="[locationId]/orders/index" options={{ title: "Orders" }} />
      <Stack.Screen name="[locationId]/orders/[orderId]" options={{ title: "" }} />
      <Stack.Screen name="[locationId]/retail" options={{ title: "Retail stock" }} />
      <Stack.Screen name="[locationId]/consumable" options={{ title: "Consumable stock" }} />
      <Stack.Screen name="[locationId]/products" options={{ title: "Products" }} />
    </Stack>
  );
}
