import { Colors } from "@/types/colors";
import { StyleSheet } from "react-native";

export const ButtonStyle = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 999,
    padding: 12,
    gap: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 14,
    fontFamily: "Lato_700Bold",
  },
  buttonIcon: {
    color: "#fff",
    fontSize: 16,
  },
  primary: {
    backgroundColor: Colors.PURPLE_BASE,
  },
  secondaryAndDanger: {
    backgroundColor: Colors.GRAY_100,
    borderWidth: 1,
    borderColor: Colors.GRAY_300,
  },
});
