import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import { Anime } from "../types/anime";

interface AnimeListItemProps {
  anime: Anime;
  onPress: () => void;
}

export function AnimeListItem({ anime, onPress }: AnimeListItemProps) {
  return (
    <Pressable style={styles.container} onPress={onPress}>
      {anime.imageUrl ? (
        <Image source={{ uri: anime.imageUrl }} style={styles.image} />
      ) : (
        <View style={styles.imagePlaceholder}>
          <Text style={styles.imagePlaceholderText}>N/A</Text>
        </View>
      )}

      <View style={styles.info}>
        <Text style={styles.title}>{anime.title}</Text>
        <Text style={styles.subtitle}>
          {anime.genre || "Sin género"} · {anime.status || "Sin estado"}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
    alignItems: "center",
    elevation: 2,
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 10,
    resizeMode: "cover",
  },
  imagePlaceholder: {
    width: 70,
    height: 70,
    borderRadius: 10,
    backgroundColor: "#cbd5e1",
    alignItems: "center",
    justifyContent: "center",
  },
  imagePlaceholderText: {
    fontSize: 12,
    color: "#475569",
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#0f172a",
  },
  subtitle: {
    marginTop: 4,
    fontSize: 14,
    color: "#64748b",
  },
});