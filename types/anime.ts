//Se define la estructura del anime sobre la informacion que contendra
export interface Anime {
  id?: number;
  title: string;
  genre: string;
  episodes: number;
  status: string;
  description: string;
  imageUrl: string;
  isDeleted?: number;
  deletedAt?: string | null;
}


//Reviews que tendra cada anime
export interface AnimeReview {
  id?: number;
  animeId: number;
  rating: number;
  opinion: string;
  createdAt: string;
}