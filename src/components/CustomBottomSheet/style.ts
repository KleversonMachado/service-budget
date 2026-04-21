import { Colors } from "@/types/colors";
import { StyleSheet } from "react-native";

export const CustomBottomSheetStyle = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  content: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  line: {
    height: 1,
    marginVertical: 20,
    marginHorizontal: -20,
    backgroundColor: Colors.GRAY_200,
  },
});
