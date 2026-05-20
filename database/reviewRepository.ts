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