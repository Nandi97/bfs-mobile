import { useColorScheme } from "@/hooks/use-color-scheme";
import { Colors } from "@/constants/theme";

export function useThemeColors() {
  const scheme = useColorScheme() ?? "light";
  return {
    text:       Colors[scheme].text,
    background: Colors[scheme].background,
    tint:       Colors[scheme].tint,
    muted:      scheme === "dark" ? "#979184" : "#6d685c",
    border:     scheme === "dark" ? "#302d28" : "#d6d0c4",
    panel:      scheme === "dark" ? "#1e1c19" : "#fcfaf5",
    activeBg:   scheme === "dark" ? "#2a2723" : "#ece6da",
    lowStock:   scheme === "dark" ? "#7c2d12" : "#fef2f2",
    lowBorder:  scheme === "dark" ? "#991b1b" : "#fecaca",
    isDark:     scheme === "dark",
  };
}
