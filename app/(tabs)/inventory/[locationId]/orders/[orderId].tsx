import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { useLocalSearchParams, useNavigation } from "expo-router";
import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react-native";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { StatusSteps } from "@/components/inventory/status-steps";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { useOrderDetail } from "@/hooks/use-order-detail";
import type { OrderStatus } from "@/hooks/use-purchase-orders";

const STATUS_ORDER: OrderStatus[] = [
  "CREATED", "UPDATED", "ORDERED", "RAISED", "DELIVERED",
];
const STATUS_LABEL: Record<OrderStatus, string> = {
  CREATED:   "Created",
  UPDATED:   "Updated",
  ORDERED:   "Ordered",
  RAISED:    "Raised",
  DELIVERED: "Delivered",
};

const MILESTONES = [
  { key: "createdAt",  label: "Created"   },
  { key: "orderedAt",  label: "Ordered"   },
  { key: "raisedAt",   label: "Raised"    },
  { key: "deliveredAt", label: "Delivered" },
] as const;

function fmtDate(d: string | null) {
  if (!d) return null;
  return new Date(d).toLocaleDateString("en-CA", {
    month: "short", day: "numeric", year: "numeric",
  });
}

export default function OrderDetailScreen() {
  const { locationId, orderId } =
    useLocalSearchParams<{ locationId: string; orderId: string }>();
  const navigation = useNavigation();
  const c          = useThemeColors();
  const { data, error, loading, updateStatus } = useOrderDetail(locationId, orderId);
  const [advancing, setAdvancing] = useState(false);

  useEffect(() => {
    if (data) {
      navigation.setOptions({
        title: `PO #${data.orderRefNumber}`,
      });
    }
  }, [navigation, data]);

  async function handleAdvance() {
    if (!data) return;
    const idx        = STATUS_ORDER.indexOf(data.status);
    const nextStatus = STATUS_ORDER[idx + 1];
    if (!nextStatus) return;

    Alert.alert(
      "Update status",
      `Mark this order as "${STATUS_LABEL[nextStatus]}"?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Confirm",
          onPress: async () => {
            setAdvancing(true);
            try {
              await updateStatus(nextStatus);
            } catch {
              Alert.alert("Error", "Failed to update status.");
            } finally {
              setAdvancing(false);
            }
          },
        },
      ]
    );
  }

  if (loading) {
    return (
      <View style={[styles.center, { backgroundColor: c.background }]}>
        <ActivityIndicator />
      </View>
    );
  }

  if (error || !data) {
    return (
      <View style={[styles.center, { backgroundColor: c.background }]}>
        <ThemedText style={{ color: "#dc2626" }}>{error ?? "Order not found"}</ThemedText>
      </View>
    );
  }

  const idx        = STATUS_ORDER.indexOf(data.status);
  const nextStatus = STATUS_ORDER[idx + 1] as OrderStatus | undefined;
  const timestamps = data as unknown as Record<string, string | null>;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: c.background }}
      contentContainerStyle={styles.content}
    >
      {/* Status + advance button */}
      <View style={styles.statusRow}>
        <View style={[styles.statusBadge, { borderColor: c.border }]}>
          <ThemedText style={[styles.statusText, { color: c.muted }]}>
            {STATUS_LABEL[data.status]}
          </ThemedText>
        </View>
        {nextStatus && (
          <TouchableOpacity
            style={[styles.advanceBtn, { borderColor: c.border, backgroundColor: c.panel }]}
            onPress={handleAdvance}
            disabled={advancing}
            activeOpacity={0.7}
          >
            <ThemedText style={styles.advanceBtnText}>
              {advancing ? "Updating…" : `Mark as ${STATUS_LABEL[nextStatus]}`}
            </ThemedText>
            <ChevronRight size={14} color={c.muted} />
          </TouchableOpacity>
        )}
      </View>

      {/* Timeline */}
      <ThemedView style={[styles.panel, { borderColor: c.border }]} lightColor={c.panel} darkColor={c.panel}>
        <StatusSteps status={data.status} />
        <View style={styles.milestones}>
          {MILESTONES.map(({ key, label }) => (
            <View key={key} style={styles.milestone}>
              <ThemedText style={[styles.msLabel, { color: c.muted }]}>{label}</ThemedText>
              <ThemedText style={styles.msDate}>
                {fmtDate(timestamps[key]) ?? "—"}
              </ThemedText>
            </View>
          ))}
        </View>
      </ThemedView>

      {/* Order meta */}
      <ThemedView style={[styles.panel, { borderColor: c.border }]} lightColor={c.panel} darkColor={c.panel}>
        {[
          { label: "Vendor",   value: data.vendor?.name ?? "—" },
          { label: "Location", value: data.location.name       },
          { label: "Ref #",    value: String(data.orderRefNumber) },
          ...(data.invoiceNumber
            ? [{ label: "Invoice", value: `${data.invoiceNumber}${data.isInvoicePaid ? " · Paid" : ""}` }]
            : []),
          ...(data.dateOfDelivery
            ? [{ label: "Delivery date", value: fmtDate(data.dateOfDelivery) ?? "—" }]
            : []),
        ].map((row, i) => (
          <View
            key={row.label}
            style={[styles.metaRow, { borderTopColor: c.border }, i === 0 && styles.rowFirst]}
          >
            <ThemedText style={[styles.metaLabel, { color: c.muted }]}>{row.label}</ThemedText>
            <ThemedText style={styles.metaValue}>{row.value}</ThemedText>
          </View>
        ))}
      </ThemedView>

      {/* Line items */}
      <View style={styles.group}>
        <ThemedText type="subtitle">Items</ThemedText>
        <ThemedView style={[styles.panel, { borderColor: c.border }]} lightColor={c.panel} darkColor={c.panel}>
          {data.items.map((item, i) => {
            const pendingRetail     = item.retailRaised     - item.retailReceived;
            const pendingConsumable = item.consumableRaised - item.consumableReceived;
            return (
              <View
                key={item.id}
                style={[styles.itemRow, { borderTopColor: c.border }, i === 0 && styles.rowFirst]}
              >
                <ThemedText type="defaultSemiBold">{item.productName}</ThemedText>
                <ThemedText style={[styles.itemCode, { color: c.muted }]}>
                  {item.productCode}
                  {item.vendorPartNumber ? ` · ${item.vendorPartNumber}` : ""}
                </ThemedText>
                <View style={styles.qtyGrid}>
                  {item.retailRaised > 0 && (
                    <View style={styles.qtyBlock}>
                      <ThemedText style={[styles.qtyLabel, { color: c.muted }]}>Retail raised</ThemedText>
                      <ThemedText style={styles.qtyVal}>{item.retailRaised}</ThemedText>
                      {item.retailReceived > 0 && (
                        <ThemedText style={[styles.qtyLabel, { color: c.muted }]}>
                          Received: {item.retailReceived}
                          {pendingRetail > 0 ? ` · Pending: ${pendingRetail}` : ""}
                        </ThemedText>
                      )}
                    </View>
                  )}
                  {item.consumableRaised > 0 && (
                    <View style={styles.qtyBlock}>
                      <ThemedText style={[styles.qtyLabel, { color: c.muted }]}>Consumable raised</ThemedText>
                      <ThemedText style={styles.qtyVal}>{item.consumableRaised}</ThemedText>
                      {item.consumableReceived > 0 && (
                        <ThemedText style={[styles.qtyLabel, { color: c.muted }]}>
                          Received: {item.consumableReceived}
                          {pendingConsumable > 0 ? ` · Pending: ${pendingConsumable}` : ""}
                        </ThemedText>
                      )}
                    </View>
                  )}
                </View>
              </View>
            );
          })}
        </ThemedView>
      </View>

      {data.notes && (
        <View style={styles.group}>
          <ThemedText type="subtitle">Notes</ThemedText>
          <ThemedView style={[styles.panel, { borderColor: c.border, padding: 14 }]} lightColor={c.panel} darkColor={c.panel}>
            <ThemedText style={{ color: c.muted }}>{data.notes}</ThemedText>
          </ThemedView>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },
  content: {
    gap: 16,
    padding: 16,
  },
  statusRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap",
  },
  statusBadge: {
    borderRadius: 6,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  statusText: {
    fontSize: 12,
  },
  advanceBtn: {
    alignItems: "center",
    borderRadius: 6,
    borderWidth: 1,
    flexDirection: "row",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  advanceBtnText: {
    fontSize: 13,
  },
  panel: {
    borderRadius: 10,
    borderWidth: 1,
    padding: 14,
    gap: 12,
  },
  milestones: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  milestone: {
    alignItems: "center",
    flex: 1,
    gap: 2,
  },
  msLabel: {
    fontSize: 10,
    textAlign: "center",
  },
  msDate: {
    fontSize: 10,
    textAlign: "center",
  },
  metaRow: {
    borderTopWidth: 1,
    flexDirection: "row",
    gap: 8,
    paddingVertical: 10,
  },
  rowFirst: {
    borderTopWidth: 0,
    paddingTop: 0,
  },
  metaLabel: {
    fontSize: 13,
    width: 100,
  },
  metaValue: {
    flex: 1,
    fontSize: 13,
  },
  group: {
    gap: 8,
  },
  itemRow: {
    borderTopWidth: 1,
    gap: 4,
    paddingVertical: 10,
  },
  itemCode: {
    fontSize: 12,
  },
  qtyGrid: {
    flexDirection: "row",
    gap: 12,
    marginTop: 4,
  },
  qtyBlock: {
    gap: 2,
  },
  qtyLabel: {
    fontSize: 11,
  },
  qtyVal: {
    fontSize: 15,
    fontWeight: "600",
    fontVariant: ["tabular-nums"],
  },
});
