import React from "react";
import { View, Text, StyleSheet, ScrollView, Image, Dimensions } from "react-native";
import catalogo from "../catalogo.json";

const { width } = Dimensions.get("window");
const isWide = width > 768; // se for tela grande (PC/tablet)

const POSTER_WIDTH = isWide ? (width - 64) / 2 : width - 32; 
const POSTER_HEIGHT = POSTER_WIDTH * 1.5;

export default function CatalogPosterScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.tituloPrincipal}>🎬 Catálogo Velozes e Furiosos</Text>

      <View style={isWide ? styles.grid : null}>
        {catalogo.map((item) => (
          <View key={item.id} style={[styles.card, { width: POSTER_WIDTH }]}>
            <Image source={{ uri: item.imagem }} style={styles.poster} />
            <View style={styles.info}>
              <Text style={styles.titulo}>{item.titulo}</Text>
              <Text style={styles.subtitulo}>
                {item.subtitulo} • {item.ano}
              </Text>
              <Text style={styles.descricao}>{item.descricao}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#0f1115",
    alignItems: "center",
  },
  tituloPrincipal: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
    textAlign: "center",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    backgroundColor: "#1c1f26",
    borderRadius: 12,
    marginBottom: 24,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 6,
  },
  poster: {
    width: "100%",
    height: POSTER_HEIGHT,
    resizeMode: "cover",
  },
  info: {
    padding: 12,
  },
  titulo: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#ffcc00",
    marginBottom: 6,
  },
  subtitulo: {
    fontSize: 14,
    color: "#bbb",
    marginBottom: 8,
  },
  descricao: {
    fontSize: 13,
    color: "#ddd",
    lineHeight: 18,
  },
});
