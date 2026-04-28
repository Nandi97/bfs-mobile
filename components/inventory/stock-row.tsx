import { View, StyleSheet } from "react-native";
import { ThemedText } from "@/components/themed-text";
import { useThemeColors } from "@/hooks/use-theme-colors";
import type { StockItem } from "@/hooks/use-inventory-stock";

interface StockRowProps {
  item: StockItem;
}

export function StockRow({ item }: StockRowProps) {
  const c   = useThemeColors();
  const low = item.reorderAt !== null && item.quantity <= item.reorderAt;

  return (
    <View style={[styles.row, { borderTopColor: c.border }]}>
      <View style={styles.main}>
        <View style={styles.copy}>
          <ThemedText type="defaultSemiBold">{item.product.name}</ThemedText>
          <ThemedText style={[styles.code, { color: c.muted }]}>
            {item.product.productCode}
            {item.product.brand ? ` · ${item.product.brand}` : ""}
          </ThemedText>
        </View>
        <View style={styles.qty}>
          <ThemedText
            type="defaultSemiBold"
            style={[styles.qtyText, { color: low ? "#dc2626" : c.text }]}
          >
            {item.quantity}
          </ThemedText>
          <ThemedText style={[styles.unit, { color: c.muted }]}>
            {item.product.unit}
          </ThemedText>
        </View>
      </View>
      {low && (
        <View style={[styles.badge, { backgroundColor: c.lowStock, borderColor: c.lowBorder }]}>
          <ThemedText style={styles.badgeText}>
            Low — reorder at {item.reorderAt}
          </ThemedText>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    borderTopWidth: 1,
    gap: 6,
    paddingVertical: 12,
  },
  main: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  copy: {
    flex: 1,
    gap: 2,
  },
  code: {
    fontSize: 12,
  },
  qty: {
    alignItems: "flex-end",
  },
  qtyText: {
    fontVariant: ["tabular-nums"],
  },
  unit: {
    fontSize: 12,
  },
  badge: {
    alignSelf: "flex-start",
    borderRadius: 4,
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeText: {
    color: "#dc2626",
    fontSize: 11,
  },
});
