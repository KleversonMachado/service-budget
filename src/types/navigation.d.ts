export type RootStackParamList = {
  home: undefined;
  createBudget: undefined;
  budget: { id: number };
  editBudget: { id: number };
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
