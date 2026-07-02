import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { router } from "expo-router";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Мамин блокнот
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/breakfast")}
      >
        <Text style={styles.buttonText}>
          🍳 Завтрак
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/lunch")}
      >
        <Text style={styles.buttonText}>
          🍲 Обед
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/snack")}
      >
        <Text style={styles.buttonText}>
          🍎 Снек
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/dinner")}
      >
        <Text style={styles.buttonText}>
          🍽️ Ужин
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#FFF8F0",
  },

  title: {
    fontSize: 32,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 40,
  },

  button: {
    backgroundColor: "#FFB84D",
    paddingVertical: 18,
    borderRadius: 12,
    marginBottom: 15,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
});