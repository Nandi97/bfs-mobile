import { ActivityIndicator, ScrollView, StyleSheet, View } from "react-native";
import { ClipboardList, Search } from "lucide-react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useDashboardData } from "@/hooks/use-dashboard-data";

export default function QueueScreen() {
  const colorScheme = useColorScheme() ?? "light";
  const { data, error, loading } = useDashboardData();
  const borderColor = colorScheme === "dark" ? "#302d28" : "#d6d0c4";
  const panelColor = colorScheme === "dark" ? "#1e1c19" : "#fcfaf5";
  const mutedColor = colorScheme === "dark" ? "#979184" : "#6d685c";

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.topBar}>
        <View>
          <ThemedText type="defaultSemiBold">Dashboard</ThemedText>
          <ThemedText>Queue</ThemedText>
        </View>
        <View style={[styles.searchButton, { borderColor, backgroundColor: panelColor }]}>
          <Search size={16} color={mutedColor} />
        </View>
      </View>

      <View style={styles.header}>
        <ThemedText type="title">Queue</ThemedText>
        <ThemedText>
          Service flow and stock movement from the same seeded dashboard source.
        </ThemedText>
      </View>

      <ThemedView
        style={[styles.panel, { borderColor }]}
        lightColor="#fcfaf5"
        darkColor="#1e1c19"
      >
        <View style={styles.panelHeader}>
          <ClipboardList size={16} color={mutedColor} />
          <ThemedText type="subtitle">Service bookings</ThemedText>
        </View>
        {loading ? <ActivityIndicator /> : null}
        {error ? <ThemedText>{error}</ThemedText> : null}
        <View style={styles.list}>
          {data?.appointments.map((item) => (
            <View
              key={item.id}
              style={[styles.row, { borderTopColor: borderColor }]}
            >
              <ThemedText type="defaultSemiBold">{item.locationName}</ThemedText>
              <ThemedText>{item.windowLabel}</ThemedText>
              <ThemedText>{item.note}</ThemedText>
            </View>
          ))}
        </View>
      </ThemedView>

      <ThemedView
        style={[styles.panel, { borderColor }]}
        lightColor="#fcfaf5"
        darkColor="#1e1c19"
      >
        <ThemedText type="subtitle">Stock transfers</ThemedText>
        <View style={styles.list}>
          {data?.transfers.map((transfer) => (
            <View key={transfer.id} style={[styles.row, { borderTopColor: borderColor }]}>
              <ThemedText type="defaultSemiBold">{transfer.sku}</ThemedText>
              <ThemedText>
                {transfer.fromName} to {transfer.toName}
              </ThemedText>
              <ThemedText>{transfer.units} units</ThemedText>
            </View>
          ))}
        </View>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: 20,
    gap: 16,
  },
  topBar: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  searchButton: {
    alignItems: "center",
    borderRadius: 8,
    borderWidth: 1,
    height: 36,
    justifyContent: "center",
    width: 36,
  },
  header: {
    gap: 6,
  },
  panel: {
    borderRadius: 10,
    borderWidth: 1,
    gap: 14,
    padding: 16,
  },
  panelHeader: {
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
  },
  list: {
    gap: 0,
  },
  row: {
    borderTopWidth: 1,
    gap: 4,
    paddingVertical: 12,
  },
});
