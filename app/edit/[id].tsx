import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { AnimeForm } from "../../components/AnimeForm";
import { useAnimes } from "../../hooks/useAnimes";
import { Anime } from "../../types/anime";

export default function EditAnimeScreen() {
  const router = useRouter();

  const { id } = useLocalSearchParams<{ id: string }>();

  const { findAnimeById, updateAnime } = useAnimes();

  const [anime, setAnime] = useState<Anime | null>(null);

  useEffect(() => {
    const animeId = Number(id);

    if (!animeId) {
      return;
    }

    const selectedAnime = findAnimeById(animeId);
    setAnime(selectedAnime);
  }, [id]);

  function handleUpdateAnime(updatedAnime: Anime) {
    if (!anime?.id) {
      return;
    }

    updateAnime(anime.id, updatedAnime);
    router.back();
  }

  if (!anime) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>Anime no encontrado.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AnimeForm
        initialValues={anime}
        submitButtonText="Actualizar anime"
        onSubmit={handleUpdateAnime}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1f5f9",
  },
  message: {
    padding: 16,
    fontSize: 16,
    color: "#64748b",
  },
});