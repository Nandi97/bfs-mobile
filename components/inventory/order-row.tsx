import { TouchableOpacity, View, StyleSheet } from "react-native";
import { ChevronRight } from "lucide-react-native";
import { ThemedText } from "@/components/themed-text";
import { StatusSteps } from "@/components/inventory/status-steps";
import { useThemeColors } from "@/hooks/use-theme-colors";
import type { PurchaseOrderSummary } from "@/hooks/use-purchase-orders";

interface OrderRowProps {
  order:    PurchaseOrderSummary;
  onPress:  () => void;
}

export function OrderRow({ order, onPress }: OrderRowProps) {
  const c = useThemeColors();

  return (
    <TouchableOpacity
      style={[styles.row, { borderTopColor: c.border }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.main}>
        <View style={styles.meta}>
          <ThemedText type="defaultSemiBold" style={styles.ref}>
            PO #{order.orderRefNumber}
          </ThemedText>
          <ThemedText style={[styles.sub, { color: c.muted }]}>
            {order.vendor?.name ?? "—"} · {order.itemCount} item{order.itemCount !== 1 ? "s" : ""} · {order.totalQty} units
          </ThemedText>
        </View>
        <ChevronRight size={16} color={c.muted} />
      </View>
      <StatusSteps status={order.status} compact />
      <ThemedText style={[styles.date, { color: c.muted }]}>
        {new Date(order.createdAt).toLocaleDateString("en-CA", {
          month: "short",
          day:   "numeric",
          year:  "numeric",
        })}
      </ThemedText>
    </TouchableOpacity>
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
  meta: {
    flex: 1,
    gap: 2,
  },
  ref: {
    fontVariant: ["tabular-nums"],
  },
  sub: {
    fontSize: 12,
  },
  date: {
    fontSize: 11,
  },
});
