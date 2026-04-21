import { Colors } from "@/types/colors";
import { StyleSheet } from "react-native";

export const CheckboxStyle = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  container: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.GRAY_500,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },
  checked: {
    backgroundColor: Colors.PURPLE_BASE,
    borderColor: Colors.PURPLE_BASE,
  },
});
