import { useFocusEffect, useRouter } from "expo-router";
import { useCallback } from "react";
import { Alert, FlatList, StyleSheet, Text, View } from "react-native";

import { AnimeCard } from "../../components/AnimeCard";
import { useAnimes } from "../../hooks/useAnimes";

export default function AnimeListScreen() {
  const router = useRouter();

  const { animes, deleteAnime, loadAnimes } = useAnimes();

  useFocusEffect(
    useCallback(() => {
      loadAnimes();
    }, [])
  );

  function handleEditAnime(id?: number) {
    if (!id) {
      return;
    }

    router.push(`/edit/${id}`);
  }

  function handleDeleteAnime(id?: number) {
    if (!id) {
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
          onPress: () => deleteAnime(id),
        },
      ]
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.screenTitle}>Lista de animes</Text>

      {animes.length === 0 ? (
        <Text style={styles.emptyText}>
          Todavía no hay animes registrados.
        </Text>
      ) : (
        <FlatList
          data={animes}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <AnimeCard
              anime={item}
              onEdit={() => handleEditAnime(item.id)}
              onDelete={() => handleDeleteAnime(item.id)}
            />
          )}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f1f5f9",
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 16,
    color: "#64748b",
    textAlign: "center",
    marginTop: 40,
  },
  listContent: {
    paddingBottom: 24,
  },
});