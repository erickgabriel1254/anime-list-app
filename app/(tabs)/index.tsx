import { useFocusEffect, useRouter } from "expo-router";
import { useCallback } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

import { AnimeListItem } from "../../components/AnimeListItem";
import { useAnimes } from "../../hooks/useAnimes";

export default function AnimeListScreen() {
  const router = useRouter();

  const { animes, loadAnimes } = useAnimes();

  useFocusEffect(
    useCallback(() => {
      loadAnimes();
    }, [])
  );

  function handleOpenAnimeDetail(id?: number) {
    if (!id) {
      return;
    }

    router.push({
      pathname: "/detail/[id]",
      params: { id: String(id) },
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.screenTitle}>Lista de animes</Text>

      {animes.length === 0 ? (
        <Text style={styles.emptyText}>Todavía no hay animes registrados.</Text>
      ) : (
        <FlatList
          data={animes}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <AnimeListItem
              anime={item}
              onPress={() => handleOpenAnimeDetail(item.id)}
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