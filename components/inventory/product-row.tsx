import { View, StyleSheet } from "react-native";
import { ThemedText } from "@/components/themed-text";
import { useThemeColors } from "@/hooks/use-theme-colors";
import type { ProductItem } from "@/hooks/use-inventory-products";

interface ProductRowProps {
  item: ProductItem;
}

export function ProductRow({ item }: ProductRowProps) {
  const c = useThemeColors();
  const low =
    item.stock !== null &&
    item.stock.reorderAt !== null &&
    item.stock.quantity <= item.stock.reorderAt;

  const tags = [
    item.isRetail     && "Retail",
    item.isConsumable && "Consumable",
    item.isKit        && "Kit",
  ].filter(Boolean) as string[];

  return (
    <View style={[styles.row, { borderTopColor: c.border }]}>
      <View style={styles.header}>
        <View style={styles.copy}>
          <ThemedText type="defaultSemiBold">{item.name}</ThemedText>
          <ThemedText style={[styles.sub, { color: c.muted }]}>
            {item.productCode}
            {item.brand ? ` · ${item.brand}` : ""}
          </ThemedText>
        </View>
        {item.stock !== null && (
          <ThemedText
            style={[
              styles.qty,
              { color: low ? "#dc2626" : c.text },
            ]}
          >
            {item.stock.quantity} {item.unit?.abbreviation ?? ""}
          </ThemedText>
        )}
      </View>
      <View style={styles.footer}>
        <View style={styles.tags}>
          {tags.map((tag) => (
            <View key={tag} style={[styles.tag, { borderColor: c.border }]}>
              <ThemedText style={[styles.tagText, { color: c.muted }]}>{tag}</ThemedText>
            </View>
          ))}
        </View>
        {item.msrp !== null && (
          <ThemedText style={[styles.price, { color: c.muted }]}>
            ${item.msrp.toFixed(2)}
          </ThemedText>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    borderTopWidth: 1,
    gap: 6,
    paddingVertical: 12,
  },
  header: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  copy: {
    flex: 1,
    gap: 2,
  },
  sub: {
    fontSize: 12,
  },
  qty: {
    fontVariant: ["tabular-nums"],
    fontSize: 13,
  },
  footer: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  tags: {
    flexDirection: "row",
    gap: 4,
  },
  tag: {
    borderRadius: 4,
    borderWidth: 1,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  tagText: {
    fontSize: 10,
  },
  price: {
    fontSize: 12,
    fontVariant: ["tabular-nums"],
  },
});
