import LoadingScreen from "@/components/loading-screen";
import { colors } from "@/config/colors";
import { setDatabase } from "@/config/database";
import { migrationV0 } from "@/services/migrations";
import { Stack } from "expo-router";
import { SQLiteProvider, type SQLiteDatabase } from "expo-sqlite";
import { StatusBar } from "expo-status-bar";
import { Suspense } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {
  const migrateDbIfNeeded = async (db: SQLiteDatabase) => {
    const DATABASE_VERSION = 1;

    setDatabase(db);

    // Leave this TS error
    let { user_version: currentDbVersion } = await db.getFirstAsync<{
      user_version: number;
    }>("PRAGMA user_version");

    console.log("currentDbVersion", currentDbVersion);

    if (currentDbVersion >= DATABASE_VERSION) {
      console.log("db is up to date");

      const tables = await db.getAllAsync<{ name: string }>(`
        SELECT name FROM sqlite_master
        WHERE type='table' AND name NOT LIKE 'sqlite_%'
        ORDER BY name
      `);

      console.log("tables", JSON.stringify(tables, null, 2));

      return;
    }

    if (currentDbVersion === 0) {
      console.log("migrating db to version 1");
      await migrationV0(db);
    }

    await db.execAsync(`PRAGMA user_version = ${DATABASE_VERSION}`);
  };

  return (
    <Suspense fallback={<LoadingScreen />}>
      <SQLiteProvider
        useSuspense
        onInit={migrateDbIfNeeded}
        databaseName="space-saver.db"
      >
        <GestureHandlerRootView style={{ flex: 1 }}>
          <SafeAreaProvider>
            <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
              <StatusBar style="dark" />
              <Stack>
                <Stack.Screen name="index" options={{ headerShown: false }} />
                <Stack.Screen name="home" options={{ headerShown: false }} />
                <Stack.Screen
                  name="swipe"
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
        </GestureHandlerRootView>
      </SQLiteProvider>
    </Suspense>
  );
}
