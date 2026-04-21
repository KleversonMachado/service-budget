import { Colors } from "@/types/colors";
import { StyleSheet } from "react-native";

export const CreateBudgetStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 62,
    paddingHorizontal: 20,
  },
  scrollable: {
    paddingBottom: 30,
  },
  line: {
    height: 1,
    backgroundColor: Colors.GRAY_300,
    marginHorizontal: -20,
  },
  header: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 20,
  },
  tableSection: {
    marginTop: 20,
    gap: 20,
  },
  textInfo: {
    gap: 12,
  },
  radioFilters: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  serviceItems: {
    gap: 20,
  },
  investmentCalcs: {
    flex: 1,
    gap: 12,
  },
  investmentItems: {
    flexDirection: "row",
    paddingBottom: 16,
    gap: 16,
  },
  numericalInvest: {
    gap: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  priceItem: {
    flexDirection: "row",
    gap: 4,
  },
  discountItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 4,
  },
  numericalInvestContainer: {
    gap: 16,
  },
  discountItemField: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  finalCalc: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: Colors.GRAY_100,
    marginHorizontal: -16,
    marginBottom: -16,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 12,
  },
  valueWithDiscount: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  tableLine: {
    height: 1,
    backgroundColor: Colors.GRAY_200,
    marginHorizontal: -20,
  },
  inputServiceContainer: {
    gap: 12,
  },
  inputWrapper: {
    flexDirection: "row",
    gap: 8,
  },
  quantityContainer: {
    backgroundColor: Colors.GRAY_100,
    borderWidth: 1,
    borderColor: Colors.GRAY_300,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  quantity: {
    width: 16,
    textAlign: "center",
  },
  serviceActions: {
    marginTop: 20,
    flexDirection: "row",
    gap: 12,
    justifyContent: "center",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
    paddingVertical: 20,
    marginBottom: 20,
  },
});
