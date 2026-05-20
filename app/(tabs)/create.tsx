import { useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import { AnimeForm } from "../../components/AnimeForm";
import { useAnimes } from "../../hooks/useAnimes";
import { Anime } from "../../types/anime";

export default function CreateAnimeScreen() {
  const router = useRouter();

  const { createAnime } = useAnimes();

  function handleCreateAnime(anime: Anime) {
    createAnime(anime);
    router.push("/");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.screenTitle}>Crear anime</Text>

      <AnimeForm
        submitButtonText="Guardar anime"
        onSubmit={handleCreateAnime}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1f5f9",
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: "bold",
    padding: 16,
    paddingBottom: 0,
  },
});