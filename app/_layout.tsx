import { colors } from "@/config/colors";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
        <StatusBar style="dark" />
        <Stack>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen
            name="month"
            options={{
              headerShadowVisible: false,
              headerStyle: { backgroundColor: colors.white },
            }}
          />
          <Stack.Screen
            name="progress"
            options={{
              headerShadowVisible: false,
              headerStyle: { backgroundColor: colors.white },
            }}
          />
        </Stack>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
