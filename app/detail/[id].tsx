import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Image, ScrollView, StyleSheet, Text, View } from "react-native";

import { CustomButton } from "../../components/CustomButton";
import { useAnimes } from "../../hooks/useAnimes";
import { Anime } from "../../types/anime";

export default function AnimeDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const { findAnimeById, deleteAnime } = useAnimes();

  const [anime, setAnime] = useState<Anime | null>(null);

  useEffect(() => {
    const animeId = Number(id);

    if (!animeId) {
      return;
    }

    const selectedAnime = findAnimeById(animeId);
    setAnime(selectedAnime);
  }, [id]);

  function handleEditAnime() {
    if (!anime?.id) {
      return;
    }

    router.push({
      pathname: "/edit/[id]",
      params: { id: String(anime.id) },
    });
  }

  function handleDeleteAnime() {
    if (!anime?.id) {
      return;
    }

    Alert.alert(
      "Eliminar anime",
      "El anime dejará de mostrarse en la lista, pero seguirá guardado en SQLite.",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: () => {
            deleteAnime(anime.id!);
            router.back();
          },
        },
      ]
    );
  }

  function handleOpenReviews() {
  if (!anime?.id) {
    return;
  }

  router.push({
    pathname: "/reviews/[id]",
    params: { id: String(anime.id) },
  });
}

  if (!anime) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>Anime no encontrado.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {anime.imageUrl ? (
        <Image source={{ uri: anime.imageUrl }} style={styles.image} />
      ) : (
        <View style={styles.imagePlaceholder}>
          <Text style={styles.imagePlaceholderText}>Sin imagen</Text>
        </View>
      )}

      <Text style={styles.title}>{anime.title}</Text>

      <View style={styles.infoBox}>
        <Text style={styles.label}>Género</Text>
        <Text style={styles.value}>{anime.genre || "No especificado"}</Text>

        <Text style={styles.label}>Episodios</Text>
        <Text style={styles.value}>{anime.episodes}</Text>

        <Text style={styles.label}>Estado</Text>
        <Text style={styles.value}>{anime.status || "No especificado"}</Text>

        <Text style={styles.label}>Descripción</Text>
        <Text style={styles.description}>
          {anime.description || "Sin descripción"}
        </Text>
      </View>

      <CustomButton
        title="Ver reseñas"
        onPress={handleOpenReviews}
        variant="secondary"
        />

      <CustomButton title="Editar anime" onPress={handleEditAnime} />
      <CustomButton
        title="Eliminar anime"
        onPress={handleDeleteAnime}
        variant="danger"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1f5f9",
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  image: {
    width: "100%",
    height: 320,
    borderRadius: 14,
    resizeMode: "cover",
    marginBottom: 16,
  },
  imagePlaceholder: {
    width: "100%",
    height: 240,
    borderRadius: 14,
    backgroundColor: "#cbd5e1",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  imagePlaceholderText: {
    color: "#475569",
    fontSize: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 16,
  },
  infoBox: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#475569",
    marginTop: 10,
  },
  value: {
    fontSize: 16,
    color: "#0f172a",
    marginTop: 4,
  },
  description: {
    fontSize: 16,
    color: "#0f172a",
    marginTop: 4,
    lineHeight: 22,
  },
  message: {
    padding: 16,
    fontSize: 16,
    color: "#64748b",
  },
});