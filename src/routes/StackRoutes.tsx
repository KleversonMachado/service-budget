import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { Home } from "@/app/Home";
import { CreateBudget } from "@/app/CreateBudget";
import { Budget } from "@/app/Budget";
import { EditBudget } from "@/app/EditBudget";

const Stack = createNativeStackNavigator();

export function StackRoutes() {
  return (
    <Stack.Navigator
      initialRouteName="home"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="home" component={Home} />
      <Stack.Screen name="createBudget" component={CreateBudget} />
      <Stack.Screen name="budget" component={Budget} />
      <Stack.Screen name="editBudget" component={EditBudget} />
    </Stack.Navigator>
  );
}
