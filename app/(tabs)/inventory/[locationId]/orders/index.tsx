import { ActivityIndicator, ScrollView, StyleSheet, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { usePurchaseOrders } from "@/hooks/use-purchase-orders";
import { OrderRow } from "@/components/inventory/order-row";

export default function OrdersScreen() {
  const { locationId }           = useLocalSearchParams<{ locationId: string }>();
  const router                   = useRouter();
  const c                        = useThemeColors();
  const { data, error, loading } = usePurchaseOrders(locationId);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: c.background }} contentContainerStyle={styles.content}>
      {loading && <ActivityIndicator style={styles.loader} />}
      {error && <ThemedText style={{ color: "#dc2626" }}>{error}</ThemedText>}

      {!loading && (data?.length ?? 0) === 0 && (
        <ThemedText style={{ color: c.muted, textAlign: "center", marginTop: 32 }}>
          No orders for this location
        </ThemedText>
      )}

      {(data?.length ?? 0) > 0 && (
        <ThemedView style={[styles.panel, { borderColor: c.border }]} lightColor={c.panel} darkColor={c.panel}>
          <View style={styles.list}>
            {data!.map((order) => (
              <OrderRow
                key={order.id}
                order={order}
                onPress={() =>
                  router.push(`/inventory/${locationId}/orders/${order.id}`)
                }
              />
            ))}
          </View>
        </ThemedView>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 16,
    padding: 16,
  },
  loader: {
    marginTop: 24,
  },
  panel: {
    borderRadius: 10,
    borderWidth: 1,
    padding: 0,
    paddingHorizontal: 14,
  },
  list: {
    gap: 0,
  },
});
