import { StyleSheet, Dimensions } from "react-native";
import { colors } from "../../styles/colors";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },

  map: {
    width: Dimensions.get("window").width,
    height: Dimensions.get("window").height,
  },

  // ======================
  // 🔵 Barra de Filtros
  // ======================
  filterBar: {
    position: "absolute",
    top: 40,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
    zIndex: 20,
  },

  filterButton: {
    backgroundColor: colors.white,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    elevation: 5,
    borderWidth: 1,
    borderColor: colors.primary,
  },

  filterText: {
    fontSize: 13,
    fontWeight: "bold",
    color: colors.primary,
  },

  // ======================
  // 🔙 Botão de Voltar
  // ======================
  backButton: {
    position: "absolute",
    top: 40,
    left: 20,
    backgroundColor: colors.primary,
    padding: 10,
    borderRadius: 30,
    elevation: 5,
    zIndex: 30,
  },

  // ======================
  // 🎯 Botão Centralizar Usuário
  // ======================
  fabUser: {
    position: "absolute",
    bottom: 140,
    right: 20,
    backgroundColor: colors.primary,
    padding: 12,
    borderRadius: 30,
    elevation: 6,
    zIndex: 20,
  },

  // ======================
  // 🎯 Botão Mostrar Todas as Fotos
  // ======================
  fabAll: {
    position: "absolute",
    bottom: 80,
    right: 20,
    backgroundColor: colors.primary,
    padding: 12,
    borderRadius: 30,
    elevation: 6,
    zIndex: 20,
  },

  // ======================
  // 🟣 MODAL
  // ======================
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  modalCloseButton: {
    position: "absolute",
    top: 40,
    right: 20,
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 10,
    borderRadius: 25,
    zIndex: 20,
  },

  modalCard: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 20,
    overflow: "hidden",
    elevation: 10,
  },

  modalImage: {
    width: "100%",
    height: 300,
  },

  modalContent: {
    padding: 15,
  },

  modalDate: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },

  modalLegend: {
    marginTop: 6,
    fontSize: 14,
    color: "#444",
  },

  modalLocationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },

  modalLocationText: {
    marginLeft: 6,
    fontSize: 14,
    color: "#555",
  },
});
