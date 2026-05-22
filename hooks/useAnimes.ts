import { useEffect, useState } from "react";

import { Anime } from "../types/anime";

import {
    createAnime as createAnimeRepository,
    getActiveAnimes,
    getAnimeById,
    softDeleteAnime,
    updateAnime as updateAnimeRepository,
} from "../database/animeRepository";

export function useAnimes() {
  const [animes, setAnimes] = useState<Anime[]>([]);

  /**
   * Carga los animes activos desde SQLite.
   */
  function loadAnimes() {
    const storedAnimes = getActiveAnimes();
    setAnimes(storedAnimes);
  }

  /**
   * Busca un anime activo por su identificador.
   */
  function findAnimeById(id: number) {
    return getAnimeById(id);
  }

  /**
   * Crea un nuevo anime y actualiza la lista local.
   */
  function createAnime(anime: Anime) {
    createAnimeRepository(anime);
    loadAnimes();
  }

  /**
   * Actualiza los datos principales de un anime existente.
   */
  function updateAnime(id: number, anime: Anime) {
    updateAnimeRepository(id, anime);
    loadAnimes();
  }

  /**
   * Marca un anime como eliminado sin borrarlo físicamente de SQLite.
   */
  function deleteAnime(id: number) {
    softDeleteAnime(id);
    loadAnimes();
  }

  useEffect(() => {
    loadAnimes();
  }, []);

  return {
    animes,
    loadAnimes,
    findAnimeById,
    createAnime,
    updateAnime,
    deleteAnime,
  };
}