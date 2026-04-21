import { StyleSheet } from "react-native";

export const StatusBadgeStyle = StyleSheet.create({
  container: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 6,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 6,
    alignSelf: "flex-start",
  },
  pointer: {
    width: 8,
    height: 8,
    borderRadius: "100%",
  },
});
