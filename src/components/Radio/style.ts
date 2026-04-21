import { Colors } from "@/types/colors";
import { StyleSheet } from "react-native";

export const RadioStyle = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 8,
  },
  container: {
    width: 24,
    height: 24,
    borderRadius: 12, // Círculo perfeito
    borderWidth: 2,
    borderColor: Colors.GRAY_500,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },
  selectedBorder: {
    borderColor: Colors.PURPLE_BASE,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.PURPLE_BASE,
  },
});
