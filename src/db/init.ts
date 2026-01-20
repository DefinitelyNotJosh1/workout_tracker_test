import initSqlJs from "sql.js";
import type { Database } from "sql.js";
import schemaSql from "./schema.sql?raw";

const DB_STORAGE_KEY = "workout_tracker_db";

let dbInstance: Database | null = null;
let sqlJsModule: any = null;

export async function initDatabase(): Promise<Database | null> {
  if (dbInstance) {
    return dbInstance;
  }

  if (!sqlJsModule) {
    sqlJsModule = await initSqlJs({
      locateFile: (file: string) => `https://sql.js.org/dist/${file}`,
    });
  }

  // Try to load from localStorage
  const savedDb = localStorage.getItem(DB_STORAGE_KEY);
  if (savedDb) {
    try {
      const uint8Array = new Uint8Array(
        atob(savedDb)
          .split("")
          .map((c) => c.charCodeAt(0))
      );
      dbInstance = new sqlJsModule.Database(uint8Array);
      return dbInstance;
    } catch (e) {
      console.error("Failed to load saved database, creating new one", e);
    }
  }

  // Create new database
  dbInstance = new sqlJsModule.Database();
  if (dbInstance) {
    dbInstance.run(schemaSql);
  }

  return dbInstance;
}

export function saveDatabase(): void {
  if (!dbInstance) return;

  const data = dbInstance.export();
  // Convert Uint8Array to binary string and then to base64
  let binary = "";
  const len = data.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(data[i]);
  }
  const base64 = btoa(binary);
  localStorage.setItem(DB_STORAGE_KEY, base64);
}

export function getDatabase(): Database | null {
  return dbInstance;
}

export function closeDatabase(): void {
  if (dbInstance) {
    dbInstance.close();
    dbInstance = null;
  }
}

export async function resetDatabase(): Promise<Database | null> {
  localStorage.removeItem(DB_STORAGE_KEY);
  if (dbInstance) {
    dbInstance.close();
    dbInstance = null;
  }
  return initDatabase();
}
