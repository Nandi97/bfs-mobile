import { ActivityIndicator, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { useLocalSearchParams, useRouter, useNavigation } from "expo-router";
import { useEffect } from "react";
import { Package, ShoppingBag, ClipboardList, Zap, ChevronRight } from "lucide-react-native";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { useInventoryDashboard } from "@/hooks/use-inventory-dashboard";
import { useInventoryLocations } from "@/hooks/use-inventory-locations";

const SECTIONS = [
  { key: "orders",     label: "Orders",           icon: ClipboardList },
  { key: "products",   label: "Products",          icon: Package       },
  { key: "retail",     label: "Retail stock",      icon: ShoppingBag   },
  { key: "consumable", label: "Consumable stock",  icon: Zap           },
];

export default function LocationHomeScreen() {
  const { locationId } = useLocalSearchParams<{ locationId: string }>();
  const router         = useRouter();
  const navigation     = useNavigation();
  const c              = useThemeColors();

  const { data: locs }          = useInventoryLocations();
  const { data, error, loading } = useInventoryDashboard(locationId);

  const locationName = locs?.find((l) => l.id === locationId)?.name ?? locationId;

  useEffect(() => {
    navigation.setOptions({ title: locationName });
  }, [navigation, locationName]);

  const totalLow = (data?.summary.lowStockRetail ?? 0) + (data?.summary.lowStockConsumable ?? 0);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: c.background }} contentContainerStyle={styles.content}>
      {/* Stats row */}
      <View style={styles.statsRow}>
        {[
          { label: "Retail SKUs",  value: data?.summary.retailProducts     ?? "—" },
          { label: "Consumable",   value: data?.summary.consumableProducts  ?? "—" },
          { label: "Low stock",    value: totalLow },
        ].map((s) => (
          <ThemedView
            key={s.label}
            style={[styles.stat, { borderColor: c.border }]}
            lightColor={c.panel}
            darkColor={c.panel}
          >
            <ThemedText type="title" style={styles.statValue}>
              {loading ? "—" : String(s.value)}
            </ThemedText>
            <ThemedText style={[styles.statLabel, { color: c.muted }]}>
              {s.label}
            </ThemedText>
          </ThemedView>
        ))}
      </View>

      {error && <ThemedText style={{ color: "#dc2626" }}>{error}</ThemedText>}

      {/* Section navigation */}
      <ThemedView style={[styles.panel, { borderColor: c.border }]} lightColor={c.panel} darkColor={c.panel}>
        {SECTIONS.map((section, i) => {
          const Icon = section.icon;
          return (
            <TouchableOpacity
              key={section.key}
              style={[
                styles.sectionRow,
                { borderTopColor: c.border },
                i === 0 && styles.rowFirst,
              ]}
              onPress={() => router.push(`/inventory/${locationId}/${section.key}`)}
              activeOpacity={0.7}
            >
              <Icon size={16} color={c.muted} />
              <ThemedText type="defaultSemiBold" style={styles.sectionLabel}>
                {section.label}
              </ThemedText>
              <ChevronRight size={16} color={c.muted} />
            </TouchableOpacity>
          );
        })}
      </ThemedView>

      {/* Low stock alerts */}
      {!loading && (data?.lowStock.length ?? 0) > 0 && (
        <View style={styles.group}>
          <ThemedText type="subtitle">Low stock alerts</ThemedText>
          <ThemedView style={[styles.panel, { borderColor: c.border }]} lightColor={c.panel} darkColor={c.panel}>
            {data!.lowStock.map((item, i) => (
              <View
                key={item.id}
                style={[styles.alertRow, { borderTopColor: c.border }, i === 0 && styles.rowFirst]}
              >
                <View style={styles.alertCopy}>
                  <ThemedText type="defaultSemiBold">{item.productName}</ThemedText>
                  <ThemedText style={[styles.alertSub, { color: c.muted }]}>
                    {item.productCode}
                  </ThemedText>
                </View>
                <ThemedText style={{ color: "#dc2626" }}>
                  {item.quantity}/{item.reorderAt} {item.unit}
                </ThemedText>
              </View>
            ))}
          </ThemedView>
        </View>
      )}

      {loading && <ActivityIndicator />}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 16,
    padding: 16,
  },
  statsRow: {
    flexDirection: "row",
    gap: 8,
  },
  stat: {
    alignItems: "center",
    borderRadius: 8,
    borderWidth: 1,
    flex: 1,
    gap: 2,
    padding: 12,
  },
  statValue: {
    fontSize: 22,
  },
  statLabel: {
    fontSize: 11,
    textAlign: "center",
  },
  panel: {
    borderRadius: 10,
    borderWidth: 1,
    overflow: "hidden",
  },
  sectionRow: {
    alignItems: "center",
    borderTopWidth: 1,
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  sectionLabel: {
    flex: 1,
  },
  rowFirst: {
    borderTopWidth: 0,
  },
  group: {
    gap: 8,
  },
  alertRow: {
    alignItems: "center",
    borderTopWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  alertCopy: {
    gap: 2,
  },
  alertSub: {
    fontSize: 11,
  },
});
