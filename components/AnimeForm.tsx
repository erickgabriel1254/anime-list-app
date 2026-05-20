import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
} from "react-native";

import { Anime } from "../types/anime";
import { CustomButton } from "./CustomButton";

interface AnimeFormProps {
  initialValues?: Anime;
  submitButtonText: string;
  onSubmit: (anime: Anime) => void;
}

export function AnimeForm({
  initialValues,
  submitButtonText,
  onSubmit,
}: AnimeFormProps) {
  const [title, setTitle] = useState(initialValues?.title ?? "");
  const [genre, setGenre] = useState(initialValues?.genre ?? "");
  const [episodes, setEpisodes] = useState(
    initialValues?.episodes?.toString() ?? ""
  );
  const [status, setStatus] = useState(initialValues?.status ?? "");
  const [description, setDescription] = useState(
    initialValues?.description ?? ""
  );
  const [imageUrl, setImageUrl] = useState(initialValues?.imageUrl ?? "");

  function handleSubmit() {
    if (!title.trim()) {
      return;
    }

    onSubmit({
      id: initialValues?.id,
      title: title.trim(),
      genre: genre.trim(),
      episodes: Number(episodes) || 0,
      status: status.trim(),
      description: description.trim(),
      imageUrl: imageUrl.trim(),
    });

    // Limpia formulario después de guardar
    if (!initialValues) {
      setTitle("");
      setGenre("");
      setEpisodes("");
      setStatus("");
      setDescription("");
      setImageUrl("");
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView 
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.label}>Título</Text>
        <TextInput
          style={styles.input}
          placeholder="Ejemplo: Naruto"
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Género</Text>
        <TextInput
          style={styles.input}
          placeholder="Ejemplo: Shonen"
          value={genre}
          onChangeText={setGenre}
        />

        <Text style={styles.label}>Episodios</Text>
        <TextInput
          style={styles.input}
          placeholder="Ejemplo: 220"
          value={episodes}
          onChangeText={setEpisodes}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Estado</Text>
        <TextInput
          style={styles.input}
          placeholder="Viendo, finalizado, pendiente"
          value={status}
          onChangeText={setStatus}
        />

        <Text style={styles.label}>Descripción</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Breve descripción del anime"
          value={description}
          onChangeText={setDescription}
          multiline
        />

        <Text style={styles.label}>URL de imagen</Text>
        <TextInput
          style={styles.input}
          placeholder="https://..."
          value={imageUrl}
          onChangeText={setImageUrl}
          autoCapitalize="none"
        />

        <CustomButton title={submitButtonText} onPress={handleSubmit} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 80,
  },
  label: {
    fontWeight: "bold",
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    padding: 12,
    backgroundColor: "#ffffff",
  },
  textArea: {
    minHeight: 90,
    textAlignVertical: "top",
  },
});