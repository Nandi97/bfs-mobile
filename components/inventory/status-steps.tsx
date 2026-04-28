import { View, StyleSheet } from "react-native";
import { ThemedText } from "@/components/themed-text";
import { useThemeColors } from "@/hooks/use-theme-colors";
import type { OrderStatus } from "@/hooks/use-purchase-orders";

const STEPS: OrderStatus[] = ["CREATED", "UPDATED", "ORDERED", "RAISED", "DELIVERED"];

const STATUS_LABEL: Record<OrderStatus, string> = {
  CREATED:   "Created",
  UPDATED:   "Updated",
  ORDERED:   "Ordered",
  RAISED:    "Raised",
  DELIVERED: "Delivered",
};

interface StatusStepsProps {
  status: OrderStatus;
  compact?: boolean;
}

export function StatusSteps({ status, compact = false }: StatusStepsProps) {
  const c     = useThemeColors();
  const idx   = STEPS.indexOf(status);

  if (compact) {
    return (
      <View style={styles.compact}>
        {STEPS.map((_, i) => (
          <View
            key={i}
            style={[
              styles.seg,
              { backgroundColor: i <= idx ? c.tint : c.border },
            ]}
          />
        ))}
        <ThemedText style={[styles.compactLabel, { color: c.muted }]}>
          {STATUS_LABEL[status]}
        </ThemedText>
      </View>
    );
  }

  return (
    <View style={styles.timeline}>
      {STEPS.map((step, i) => (
        <View key={step} style={styles.node}>
          <View style={styles.nodeRow}>
            {i > 0 && (
              <View
                style={[
                  styles.line,
                  { backgroundColor: i <= idx ? c.tint : c.border },
                ]}
              />
            )}
            <View
              style={[
                styles.dot,
                {
                  backgroundColor: i <= idx ? c.tint : "transparent",
                  borderColor: i <= idx ? c.tint : c.border,
                },
              ]}
            />
            {i < STEPS.length - 1 && (
              <View
                style={[
                  styles.line,
                  { backgroundColor: i < idx ? c.tint : c.border },
                ]}
              />
            )}
          </View>
          <ThemedText
            style={[
              styles.nodeLabel,
              { color: i <= idx ? c.text : c.muted },
            ]}
          >
            {STATUS_LABEL[step]}
          </ThemedText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  compact: {
    alignItems: "center",
    flexDirection: "row",
    gap: 2,
  },
  seg: {
    borderRadius: 2,
    height: 4,
    width: 14,
  },
  compactLabel: {
    fontSize: 11,
    marginLeft: 4,
  },
  timeline: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  node: {
    alignItems: "center",
    flex: 1,
    gap: 6,
  },
  nodeRow: {
    alignItems: "center",
    flexDirection: "row",
    width: "100%",
  },
  dot: {
    borderRadius: 6,
    borderWidth: 1.5,
    height: 12,
    width: 12,
  },
  line: {
    flex: 1,
    height: 1.5,
  },
  nodeLabel: {
    fontSize: 10,
    textAlign: "center",
  },
});
