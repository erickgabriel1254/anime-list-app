import { AnimeReview } from "../types/anime";
import { database } from "./database";

/**
 * Obtiene todas las reseñas registradas junto con el nombre del anime.
 */
export function getAllReviews() {
  return database.getAllSync<
    AnimeReview & { animeTitle: string }
  >(`
    SELECT 
      animeReviews.id,
      animeReviews.animeId,
      animeReviews.rating,
      animeReviews.opinion,
      animeReviews.createdAt,
      animes.title AS animeTitle
    FROM animeReviews
    INNER JOIN animes ON animes.id = animeReviews.animeId
    WHERE animes.isDeleted = 0
    ORDER BY animeReviews.id DESC;
  `);
}

/**
 * Obtiene todas las reseñas de un anime específico.
 */
export function getReviewsByAnimeId(animeId: number): AnimeReview[] {
  return database.getAllSync<AnimeReview>(
    `
    SELECT * FROM animeReviews
    WHERE animeId = ?
    ORDER BY id DESC;
    `,
    [animeId]
  );
}

/**
 * Inserta una nueva reseña asociada a un anime.
 */
export function createReview(review: AnimeReview) {
  database.runSync(
    `
    INSERT INTO animeReviews
    (animeId, rating, opinion, createdAt)
    VALUES (?, ?, ?, ?);
    `,
    [
      review.animeId,
      review.rating,
      review.opinion,
      review.createdAt,
    ]
  );
}

/**
 * Actualiza la calificación y opinión de una reseña existente.
 */
export function updateReview(id: number, data: Pick<AnimeReview, "rating" | "opinion">) {
  database.runSync(
    `
    UPDATE animeReviews
    SET rating = ?, opinion = ?
    WHERE id = ?;
    `,
    [data.rating, data.opinion, id]
  );
}

/**
 * Elimina una reseña por su identificador.
 */
export function deleteReview(id: number) {
  database.runSync(
    `
    DELETE FROM animeReviews WHERE id = ?;
    `,
    [id]
  );
}