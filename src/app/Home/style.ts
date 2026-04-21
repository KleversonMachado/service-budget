import { Colors } from "@/types/colors";
import { StyleSheet } from "react-native";

export const HomeStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 62,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingBottom: 20,
  },
  line: {
    height: 1,
    backgroundColor: Colors.GRAY_300,
    marginHorizontal: -20,
  },
  searchContainer: {
    marginTop: 24,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  itemsContainer: {
    marginTop: 24,
    gap: 8,
  },
  filterStatusCheckboxes: {
    marginTop: 16,
    marginBottom: 20,
    gap: 12,
  },
  radioFilters: {
    marginBottom: 32,
  },
  filterActions: {
    marginVertical: 20,
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
  },
});
