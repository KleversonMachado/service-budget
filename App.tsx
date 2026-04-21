import { Lato_400Regular, Lato_700Bold } from "@expo-google-fonts/lato";
import { View } from "react-native";
import { useFonts } from "@expo-google-fonts/lato";

import { SafeAreaProvider } from "react-native-safe-area-context";
import { Routes } from "@/routes";

export default function App() {
  const [fontsLoaded] = useFonts({
    Lato_400Regular,
    Lato_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <View style={{ flex: 1 }}>
        <Routes />
      </View>
    </SafeAreaProvider>
  );
}
