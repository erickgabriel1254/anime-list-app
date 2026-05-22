import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { getAnimeById } from "../../database/animeRepository";
import {
  createReview,
  deleteReview,
  getReviewsByAnimeId,
  updateReview,
} from "../../database/reviewRepository";
import { AnimeReview } from "../../types/anime";

// ─── Star display (read-only) ────────────────────────────────────────────────
function StarDisplay({ rating }: { rating: number }) {
  return (
    <View style={styles.starsRow}>
      <Ionicons name={rating >= 1 ? "star" : "star-outline"} size={18} color="#f59e0b" />
      <Ionicons name={rating >= 2 ? "star" : "star-outline"} size={18} color="#f59e0b" />
      <Ionicons name={rating >= 3 ? "star" : "star-outline"} size={18} color="#f59e0b" />
      <Ionicons name={rating >= 4 ? "star" : "star-outline"} size={18} color="#f59e0b" />
      <Ionicons name={rating >= 5 ? "star" : "star-outline"} size={18} color="#f59e0b" />
    </View>
  );
}

// ─── Star picker (interactive) ────────────────────────────────────────────────
function StarPicker({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <View style={styles.starPickerRow}>
      {[1, 2, 3, 4, 5].map((star) => (
        <TouchableOpacity
          key={star}
          onPress={() => onChange(star)}
          activeOpacity={0.7}
        >
          <Ionicons
            name={star <= value ? "star" : "star-outline"}
            size={44}
            color="#f59e0b"
          />
        </TouchableOpacity>
      ))}
    </View>
  );
}

const RATING_LABELS = ["", "Pésimo 😣", "Malo 😕", "Regular 😐", "Bueno 😊", "Excelente 🌟"];

// ─── Screen ──────────────────────────────────────────────────────────────────
export default function AnimeReviewsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const animeId = Number(id);

  const [animeTitle, setAnimeTitle] = useState("");
  const [reviews, setReviews] = useState<AnimeReview[]>([]);

  // Modal state
  const [modalVisible, setModalVisible] = useState(false);
  const [editingReview, setEditingReview] = useState<AnimeReview | null>(null);
  const [rating, setRating] = useState(5);
  const [opinion, setOpinion] = useState("");

  const loadData = useCallback(() => {
    const anime = getAnimeById(animeId);
    setAnimeTitle(anime?.title ?? "Anime");
    setReviews(getReviewsByAnimeId(animeId));
  }, [animeId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  function openCreateModal() {
    setEditingReview(null);
    setRating(5);
    setOpinion("");
    setModalVisible(true);
  }

  function openEditModal(review: AnimeReview) {
    setEditingReview(review);
    setRating(review.rating);
    setOpinion(review.opinion ?? "");
    setModalVisible(true);
  }

  function handleSave() {
    if (opinion.trim() === "") {
      Alert.alert("Campo vacío", "Por favor escribe tu opinión antes de guardar.");
      return;
    }

    if (editingReview?.id) {
      updateReview(editingReview.id, { rating, opinion: opinion.trim() });
    } else {
      createReview({
        animeId,
        rating,
        opinion: opinion.trim(),
        createdAt: new Date().toISOString(),
      });
    }

    setModalVisible(false);
    loadData();
  }

  function handleDelete(review: AnimeReview) {
    Alert.alert(
      "Eliminar reseña",
      "¿Estás seguro de que quieres eliminar esta reseña?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: () => {
            deleteReview(review.id!);
            loadData();
          },
        },
      ]
    );
  }

  function formatDate(iso: string) {
    try {
      return new Date(iso).toLocaleDateString("es-MX", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return iso;
    }
  }

  const avgRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : 0;

  return (
    <View style={styles.container}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Reseñas</Text>
        <Text style={styles.headerSubtitle} numberOfLines={1}>
          {animeTitle}
        </Text>

        {reviews.length > 0 && (
          <View style={styles.avgRow}>
            <StarDisplay rating={Math.round(avgRating)} />
            <Text style={styles.avgText}>
              {avgRating.toFixed(1)} / 5 · {reviews.length} reseña
              {reviews.length !== 1 ? "s" : ""}
            </Text>
          </View>
        )}
      </View>

      {/* ── Empty state ── */}
      {reviews.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="chatbubble-ellipses-outline" size={72} color="#c4b5fd" />
          <Text style={styles.emptyTitle}>Sin reseñas aún</Text>
          <Text style={styles.emptySubtitle}>
            Sé el primero en compartir tu opinión sobre este anime.
          </Text>
        </View>
      ) : (
        <FlatList
          data={reviews}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <StarDisplay rating={item.rating} />
                <View style={styles.cardActions}>
                  <TouchableOpacity
                    onPress={() => openEditModal(item)}
                    style={styles.iconBtn}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="pencil" size={16} color="#7c3aed" />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => handleDelete(item)}
                    style={[styles.iconBtn, styles.iconBtnDanger]}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="trash-outline" size={16} color="#ef4444" />
                  </TouchableOpacity>
                </View>
              </View>

              <Text style={styles.ratingBadge}>{RATING_LABELS[item.rating]}</Text>

              {item.opinion ? (
                <Text style={styles.opinion}>{item.opinion}</Text>
              ) : null}

              <Text style={styles.date}>{formatDate(item.createdAt)}</Text>
            </View>
          )}
        />
      )}

      {/* ── FAB ── */}
      <TouchableOpacity
        style={styles.fab}
        onPress={openCreateModal}
        activeOpacity={0.85}
      >
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>

      {/* ── Create / Edit modal ── */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.modalOverlay}
        >
          <View style={styles.modalSheet}>
            <View style={styles.modalHandle} />

            <Text style={styles.modalTitle}>
              {editingReview ? "Editar reseña" : "Nueva reseña"}
            </Text>

            <Text style={styles.modalLabel}>Calificación</Text>
            <StarPicker value={rating} onChange={setRating} />
            <Text style={styles.ratingLabel}>{RATING_LABELS[rating]}</Text>

            <Text style={styles.modalLabel}>Opinión</Text>
            <TextInput
              style={styles.textInput}
              placeholder="Escribe tu opinión aquí..."
              placeholderTextColor="#94a3b8"
              multiline
              numberOfLines={4}
              value={opinion}
              onChangeText={setOpinion}
              maxLength={500}
            />
            <Text style={styles.charCount}>{opinion.length} / 500</Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalBtn, styles.cancelBtn]}
                onPress={() => setModalVisible(false)}
                activeOpacity={0.8}
              >
                <Text style={styles.cancelBtnText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalBtn, styles.saveBtn]}
                onPress={handleSave}
                activeOpacity={0.8}
              >
                <Ionicons
                  name="checkmark"
                  size={18}
                  color="#fff"
                  style={{ marginRight: 4 }}
                />
                <Text style={styles.saveBtnText}>Guardar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

// ─── Styles ──────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1f5f9",
  },

  // Header
  header: {
    backgroundColor: "#7c3aed",
    paddingTop: 56,
    paddingBottom: 24,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: "800",
    color: "#fff",
    letterSpacing: 0.3,
  },
  headerSubtitle: {
    fontSize: 15,
    color: "#ddd6fe",
    marginTop: 2,
    marginBottom: 12,
  },
  avgRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  avgText: {
    color: "#ede9fe",
    fontSize: 13,
    fontWeight: "600",
  },
  starsRow: {
    flexDirection: "row",
    gap: 2,
  },

  // List
  list: {
    padding: 16,
    paddingBottom: 110,
  },

  // Card
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#7c3aed",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  cardActions: {
    flexDirection: "row",
    gap: 8,
  },
  iconBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#f3f0ff",
    alignItems: "center",
    justifyContent: "center",
  },
  iconBtnDanger: {
    backgroundColor: "#fff0f0",
  },
  ratingBadge: {
    fontSize: 13,
    fontWeight: "600",
    color: "#7c3aed",
    marginBottom: 8,
  },
  opinion: {
    fontSize: 14,
    color: "#334155",
    lineHeight: 21,
    marginBottom: 10,
  },
  date: {
    fontSize: 12,
    color: "#94a3b8",
  },

  // Empty state
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    gap: 12,
    paddingBottom: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#4c1d95",
    textAlign: "center",
  },
  emptySubtitle: {
    fontSize: 14,
    color: "#6b7280",
    textAlign: "center",
    lineHeight: 21,
  },

  // FAB
  fab: {
    position: "absolute",
    bottom: 28,
    right: 24,
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: "#7c3aed",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#7c3aed",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.45,
    shadowRadius: 10,
    elevation: 8,
  },

  // Modal
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  modalSheet: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: Platform.OS === "ios" ? 44 : 28,
  },
  modalHandle: {
    width: 40,
    height: 4,
    backgroundColor: "#e2e8f0",
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1e1b4b",
    marginBottom: 20,
    textAlign: "center",
  },
  modalLabel: {
    fontSize: 12,
    fontWeight: "700",
    color: "#64748b",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 4,
  },
  starPickerRow: {
    flexDirection: "row",
    gap: 8,
    justifyContent: "center",
    marginVertical: 8,
  },
  ratingLabel: {
    textAlign: "center",
    fontSize: 15,
    fontWeight: "600",
    color: "#7c3aed",
    marginBottom: 20,
    minHeight: 22,
  },
  textInput: {
    borderWidth: 1.5,
    borderColor: "#e2e8f0",
    borderRadius: 12,
    padding: 12,
    fontSize: 14,
    color: "#1e293b",
    textAlignVertical: "top",
    minHeight: 110,
    backgroundColor: "#f8fafc",
  },
  charCount: {
    fontSize: 11,
    color: "#94a3b8",
    textAlign: "right",
    marginTop: 4,
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: "row",
    gap: 12,
  },
  modalBtn: {
    flex: 1,
    height: 50,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  cancelBtn: {
    backgroundColor: "#f1f5f9",
  },
  cancelBtnText: {
    color: "#64748b",
    fontWeight: "600",
    fontSize: 15,
  },
  saveBtn: {
    backgroundColor: "#7c3aed",
  },
  saveBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },
});