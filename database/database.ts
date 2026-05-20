import * as SQLite from "expo-sqlite";

export const database = SQLite.openDatabaseSync("anime-list.db");

/**
 * Inicializa las tablas principales de la aplicación.
 */
export function initializeDatabase() {
  database.execSync(`
    CREATE TABLE IF NOT EXISTS animes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      genre TEXT,
      episodes INTEGER,
      status TEXT,
      description TEXT,
      imageUrl TEXT,
      isDeleted INTEGER DEFAULT 0,
      deletedAt TEXT
    );

    CREATE TABLE IF NOT EXISTS animeReviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      animeId INTEGER NOT NULL,
      rating REAL NOT NULL,
      opinion TEXT,
      createdAt TEXT,
      FOREIGN KEY (animeId) REFERENCES animes(id)
    );
  `);
}