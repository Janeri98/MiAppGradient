import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { LinearGradient } from "expo-linear-gradient";

export default function Gradient() {
  return (
    <LinearGradient
      colors={["#ff7e5f", "#feb47b", "#4facfe"]}
      style={styles.container}
    >
      <Text style={styles.text}>Pantalla con Linear Gradient 🌈</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 22, fontWeight: "bold", color: "#fff" }
});
