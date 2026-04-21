import { Colors } from "@/types/colors";
import { StyleSheet } from "react-native";

export const ItemStyle = StyleSheet.create({
  container: {
    position: "relative",
    padding: 16,
    borderRadius: 10,
    backgroundColor: Colors.GRAY_100,
    borderWidth: 1,
    borderColor: Colors.GRAY_200,
    flexDirection: "row",
    gap: 12,
  },
  labelSide: {
    gap: 8,
    flex: 1,
    flexShrink: 1,
  },
  infoSide: {
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "flex-end",
    minWidth: 80,
  },
  valueContainer: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 4,
  },
  badgePosition: {
    position: "relative",
    right: -8,
    top: -8,
    alignSelf: "flex-end",
  },
});
