import { Colors } from "@/types/colors";
import { StyleSheet } from "react-native";

export const BudgetStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 62,
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginBottom: 20,
  },
  line: {
    height: 1,
    backgroundColor: Colors.GRAY_300,
    marginHorizontal: -20,
  },
  scrollable: {
    paddingBottom: 30,
  },
  tablesWrapper: {
    paddingTop: 20,
    gap: 20,
  },
  serviceTableWrapper: {
    gap: 20,
  },
  totalContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 16,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 10,
    backgroundColor: Colors.GRAY_100,
    borderWidth: 1,
    borderColor: Colors.GRAY_200,
    marginBottom: 20,
  },
  totalIcon: {
    backgroundColor: Colors.PURPLE_LIGHT,
    borderRadius: 8,
    padding: 8,
  },
  rowAndBetween: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  badgeDiscount: {
    backgroundColor: Colors.SUCCESS_LIGHT,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  totalInfo: {
    marginTop: 8,
    paddingTop: 8,
    alignItems: "center",
    borderTopWidth: 1,
    borderColor: Colors.GRAY_200,
  },
  totalPriceInfo: {
    flexDirection: "row",
    gap: 4,
    alignItems: "baseline",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 20,
    marginBottom: 20,
    flexWrap: "wrap",
  },
  footerLeftActions: {
    flexDirection: "row",
    gap: 8,
  },
});
