import { ActivityIndicator, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";
import { ChevronRight } from "lucide-react-native";
import { ThemedText } from "@/components/themed-text";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { useInventoryLocations } from "@/hooks/use-inventory-locations";
import type { LocationItem } from "@/hooks/use-inventory-locations";

const TYPE_LABEL: Record<LocationItem["type"], string> = {
  HEAD_OFFICE: "Head Office",
  CORPORATE:   "Corporate",
  FRANCHISE:   "Franchise",
};

export default function LocationListScreen() {
  const c                     = useThemeColors();
  const router                = useRouter();
  const { data, error, loading } = useInventoryLocations();

  const groups: Record<string, LocationItem[]> = {};
  for (const loc of data ?? []) {
    const key = TYPE_LABEL[loc.type];
    if (!groups[key]) groups[key] = [];
    groups[key].push(loc);
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: c.background }} contentContainerStyle={styles.content}>
      <ThemedText style={[styles.subtitle, { color: c.muted }]}>
        Select a location to view its inventory
      </ThemedText>

      {loading && <ActivityIndicator style={styles.loader} />}
      {error && <ThemedText style={{ color: "#dc2626" }}>{error}</ThemedText>}

      {Object.entries(groups).map(([group, locs]) => (
        <View key={group} style={styles.group}>
          <ThemedText style={[styles.groupLabel, { color: c.muted }]}>
            {group.toUpperCase()}
          </ThemedText>
          <View style={[styles.panel, { borderColor: c.border, backgroundColor: c.panel }]}>
            {locs.map((loc, i) => (
              <TouchableOpacity
                key={loc.id}
                style={[
                  styles.row,
                  { borderTopColor: c.border },
                  i === 0 && styles.rowFirst,
                ]}
                onPress={() => router.push(`/inventory/${loc.id}`)}
                activeOpacity={0.7}
              >
                <View style={styles.rowCopy}>
                  <ThemedText type="defaultSemiBold">{loc.name}</ThemedText>
                  {loc.address && (
                    <ThemedText style={[styles.address, { color: c.muted }]}>
                      {loc.address}
                    </ThemedText>
                  )}
                </View>
                <ChevronRight size={16} color={c.muted} />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 20,
    padding: 16,
  },
  subtitle: {
    fontSize: 13,
  },
  loader: {
    marginTop: 24,
  },
  group: {
    gap: 6,
  },
  groupLabel: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  panel: {
    borderRadius: 10,
    borderWidth: 1,
    overflow: "hidden",
  },
  row: {
    alignItems: "center",
    borderTopWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  rowFirst: {
    borderTopWidth: 0,
  },
  rowCopy: {
    flex: 1,
    gap: 2,
  },
  address: {
    fontSize: 11,
  },
});
