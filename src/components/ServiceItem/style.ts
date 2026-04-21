import { StyleSheet } from "react-native";

export const ServiceItemStyle = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  description: {},
  priceItem: {
    flexDirection: "row",
    gap: 4,
  },
  numericInfo: {
    alignItems: "flex-end",
  },
  editButton: {
    alignSelf: "center",
  },
});
