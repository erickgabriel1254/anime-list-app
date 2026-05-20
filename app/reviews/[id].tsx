import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function AnimeReviewsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reseñas del anime</Text>

      <Text style={styles.text}>
        Isma aqui aumentale todo lo de reviews, ponle que se pueda crear editar o elimnar esa review, por ahora solo esta el Create en el CRUD.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f1f5f9",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
  },
  text: {
    fontSize: 16,
    color: "#334155",
    marginBottom: 10,
    lineHeight: 22,
  },
});