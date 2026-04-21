import { Colors } from "@/types/colors";
import { StyleSheet } from "react-native";

export const TableStyle = StyleSheet.create({
  container: {
    borderColor: Colors.GRAY_200,
    borderRadius: 12,
    borderWidth: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomColor: Colors.GRAY_200,
    borderBottomWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  content: {
    padding: 16,
  },
});
