import { ActivityIndicator, ScrollView, StyleSheet, View } from "react-native";
import {
  BriefcaseBusiness,
  Building2,
  CalendarRange,
  Search,
  Users,
} from "lucide-react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useDashboardData } from "@/hooks/use-dashboard-data";

const navItems = [
  { label: "Dashboard", icon: Building2, current: true },
  { label: "Operations", icon: BriefcaseBusiness, current: false },
  { label: "Planning", icon: CalendarRange, current: false },
  { label: "Team", icon: Users, current: false },
];

export default function DashboardScreen() {
  const colorScheme = useColorScheme() ?? "light";
  const { data, error, loading } = useDashboardData();
  const borderColor = colorScheme === "dark" ? "#302d28" : "#d6d0c4";
  const panelColor = colorScheme === "dark" ? "#1e1c19" : "#fcfaf5";
  const mutedColor = colorScheme === "dark" ? "#979184" : "#6d685c";
  const activeBg = colorScheme === "dark" ? "#2a2723" : "#ece6da";

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.topBar}>
        <View>
          <ThemedText type="defaultSemiBold">Dashboard</ThemedText>
          <ThemedText>Overview</ThemedText>
        </View>
        <View style={[styles.searchButton, { borderColor, backgroundColor: panelColor }]}>
          <Search size={16} color={mutedColor} />
        </View>
      </View>

      <View style={styles.header}>
        <ThemedText type="title">Operations</ThemedText>
        <ThemedText>
          Starter-style dashboard shell, narrowed for store checks on the move.
        </ThemedText>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.navRow}
      >
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <View
              key={item.label}
              style={[
                styles.navItem,
                {
                  borderColor,
                  backgroundColor: item.current ? activeBg : panelColor,
                },
              ]}
            >
              <Icon size={16} color={item.current ? undefined : mutedColor} />
              <ThemedText type="defaultSemiBold">{item.label}</ThemedText>
            </View>
          );
        })}
      </ScrollView>

      <ThemedView
        style={[styles.panel, { borderColor }]}
        lightColor="#fcfaf5"
        darkColor="#1e1c19"
      >
        <ThemedText type="subtitle">Store status</ThemedText>
        {loading ? <ActivityIndicator /> : null}
        {error ? <ThemedText>{error}</ThemedText> : null}
        <View style={styles.list}>
          {data?.stores.map((item) => (
            <View key={item.id} style={[styles.row, { borderTopColor: borderColor }]}>
              <View style={styles.rowCopy}>
                <ThemedText type="defaultSemiBold">{item.name}</ThemedText>
                <ThemedText>
                  {item.type} · {item.managerName}
                </ThemedText>
              </View>
              <ThemedText>{item.serviceQueueLabel}</ThemedText>
              <ThemedText>{item.stockAlert}</ThemedText>
            </View>
          ))}
        </View>
      </ThemedView>

      <ThemedView
        style={[styles.panel, { borderColor }]}
        lightColor="#fcfaf5"
        darkColor="#1e1c19"
      >
        <ThemedText type="subtitle">Today&apos;s actions</ThemedText>
        <View style={styles.list}>
          {data?.actions.map((action) => (
            <View key={action.id} style={[styles.row, { borderTopColor: borderColor }]}>
              <ThemedText>{action.title}</ThemedText>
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
  navRow: {
    gap: 8,
  },
  navItem: {
    alignItems: "center",
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  panel: {
    borderRadius: 10,
    borderWidth: 1,
    gap: 14,
    padding: 16,
  },
  list: {
    gap: 0,
  },
  row: {
    borderTopWidth: 1,
    gap: 4,
    paddingVertical: 12,
  },
  rowCopy: {
    gap: 2,
  },
});
