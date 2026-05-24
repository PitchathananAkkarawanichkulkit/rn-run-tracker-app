import { Stack } from "expo-router";
import { useFonts, Kanit_400Regular, Kanit_700Bold, } from "@expo-google-fonts/kanit";
import { useEffect } from "react";
import * as SplashScreen  from "expo-splash-screen";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Kanit_400Regular,
    Kanit_700Bold,
  });

  useEffect(() => {
    async function prepare() {
      await SplashScreen.preventAutoHideAsync();
    }
    prepare();
  }, []);

  if (!fontsLoaded) {
    return null;
  } else {
    SplashScreen.hideAsync();
  }


  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: "#2c43f5",
        },

        headerTitleStyle: {
          fontFamily: "Kanit_400Regular",
          color: "#fff",
          fontSize: 20,
        },
        headerTitleAlign: "center",
        headerTintColor: "#fff",
        headerBackButtonDisplayMode: "minimal",
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="add" options={{ title: "เพิ่มรายการ" }} />
      <Stack.Screen name="run" options={{ title: "Run Tracker V.1.0.0" }} />
      <Stack.Screen name="[id]" options={{ title: "รายละเอียดการวิ่ง" }} />
    </Stack>
  );
}
