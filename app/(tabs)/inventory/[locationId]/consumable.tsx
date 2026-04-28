import { ActivityIndicator, ScrollView, StyleSheet, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { StockRow } from "@/components/inventory/stock-row";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { useInventoryStock } from "@/hooks/use-inventory-stock";

export default function ConsumableStockScreen() {
  const { locationId }           = useLocalSearchParams<{ locationId: string }>();
  const c                        = useThemeColors();
  const { data, error, loading } = useInventoryStock(locationId, "consumable");

  return (
    <ScrollView style={{ flex: 1, backgroundColor: c.background }} contentContainerStyle={styles.content}>
      <ThemedText style={[styles.subtitle, { color: c.muted }]}>
        Products used in service delivery at this location
      </ThemedText>

      {loading && <ActivityIndicator style={styles.loader} />}
      {error && <ThemedText style={{ color: "#dc2626" }}>{error}</ThemedText>}

      {!loading && (data?.length ?? 0) === 0 && (
        <ThemedText style={{ color: c.muted, textAlign: "center", marginTop: 32 }}>
          No consumable stock at this location
        </ThemedText>
      )}

      {(data?.length ?? 0) > 0 && (
        <ThemedView
          style={[styles.panel, { borderColor: c.border }]}
          lightColor={c.panel}
          darkColor={c.panel}
        >
          <View style={styles.list}>
            {data!.map((item) => (
              <StockRow key={item.id} item={item} />
            ))}
          </View>
        </ThemedView>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { gap: 16, padding: 16 },
  subtitle: { fontSize: 13 },
  loader: { marginTop: 24 },
  panel: {
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 14,
  },
  list: { gap: 0 },
});
