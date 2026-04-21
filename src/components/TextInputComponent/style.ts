import { Colors } from "@/types/colors";
import { StyleSheet } from "react-native";

export const TextInputStyle = StyleSheet.create({
  container: {
    position: "relative",
    //flex: 1,
  },
  input: {
    width: "100%",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 999,
    backgroundColor: Colors.GRAY_100,
    borderWidth: 1,
    borderColor: Colors.GRAY_300,
    color: Colors.GRAY_700,
    fontFamily: "Lato_400Regular",
    fontSize: 16,
  },
  icon: {
    position: "absolute",
    left: 16,
    top: 12,
  },
});
