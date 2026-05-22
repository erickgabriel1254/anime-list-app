import { Anime } from "../types/anime";
import { database } from "./database";

/**
 * Obtiene únicamente los animes activos, excluyendo los eliminados lógicamente.
 */
export function getActiveAnimes(): Anime[] {
  return database.getAllSync<Anime>(`
    SELECT *
    FROM animes
    WHERE isDeleted = 0
    ORDER BY id DESC;
  `);
}

/**
 * Obtiene un anime activo por su identificador.
 */
export function getAnimeById(id: number): Anime | null {
  const anime = database.getFirstSync<Anime>(
    `
    SELECT *
    FROM animes
    WHERE id = ? AND isDeleted = 0;
    `,
    [id]
  );

  return anime ?? null;
}

/**
 * Inserta un nuevo anime en la base de datos local.
 */
export function createAnime(anime: Anime) {
  database.runSync(
    `
    INSERT INTO animes
    (title, genre, episodes, status, description, imageUrl, isDeleted, deletedAt)
    VALUES (?, ?, ?, ?, ?, ?, 0, NULL);
    `,
    [
      anime.title,
      anime.genre,
      anime.episodes,
      anime.status,
      anime.description,
      anime.imageUrl,
    ]
  );
}

/**
 * Actualiza los datos principales de un anime existente.
 */
export function updateAnime(id: number, anime: Anime) {
  database.runSync(
    `
    UPDATE animes
    SET title = ?,
        genre = ?,
        episodes = ?,
        status = ?,
        description = ?,
        imageUrl = ?
    WHERE id = ? AND isDeleted = 0;
    `,
    [
      anime.title,
      anime.genre,
      anime.episodes,
      anime.status,
      anime.description,
      anime.imageUrl,
      id,
    ]
  );
}

/**
 * Realiza un borrado lógico del anime.
 * El registro permanece en SQLite, pero deja de mostrarse en la app.
 */
export function softDeleteAnime(id: number) {
  database.runSync(
    `
    UPDATE animes
    SET isDeleted = 1,
        deletedAt = ?
    WHERE id = ?;
    `,
    [new Date().toISOString(), id]
  );
}