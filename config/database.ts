import { SQLiteDatabase } from "expo-sqlite";

let dbInstance: SQLiteDatabase | null = null;

export const getDatabase = (): SQLiteDatabase => {
  if (!dbInstance) {
    throw new Error(
      "Database not initialized. Make sure SQLiteProvider is set up and setDatabase() has been called."
    );
  }
  return dbInstance;
};

export const setDatabase = (db: SQLiteDatabase) => {
  dbInstance = db;
};

// For backward compatibility, export db as a getter
export const db = new Proxy({} as SQLiteDatabase, {
  get(_target, prop) {
    return getDatabase()[prop as keyof SQLiteDatabase];
  },
});