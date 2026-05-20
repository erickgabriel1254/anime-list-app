import { Image, StyleSheet, Text, View } from "react-native";

import { Anime } from "../types/anime";
import { CustomButton } from "./CustomButton";

interface AnimeCardProps {
  anime: Anime;
  onEdit: () => void;
  onDelete: () => void;
}

export function AnimeCard({ anime, onEdit, onDelete }: AnimeCardProps) {
  return (
    <View style={styles.card}>
      {anime.imageUrl ? (
        <Image source={{ uri: anime.imageUrl }} style={styles.image} />
      ) : null}

      <View style={styles.content}>
        <Text style={styles.title}>{anime.title}</Text>
        <Text style={styles.text}>Género: {anime.genre}</Text>
        <Text style={styles.text}>Episodios: {anime.episodes}</Text>
        <Text style={styles.text}>Estado: {anime.status}</Text>
        <Text style={styles.description}>{anime.description}</Text>

        <CustomButton title="Editar" onPress={onEdit} />
        <CustomButton
          title="Eliminar"
          onPress={onDelete}
          variant="danger"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    marginBottom: 16,
    overflow: "hidden",
    elevation: 3,
  },
  image: {
    width: "100%",
    height: 150,
    resizeMode: "cover",
  },
  content: {
    padding: 14,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 6,
  },
  text: {
    fontSize: 14,
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: "#475569",
    marginTop: 6,
    marginBottom: 10,
  },
});