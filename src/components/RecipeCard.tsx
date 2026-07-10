import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";

import type { Recipe } from "@/models/Recipe";

interface RecipeCardProps {
  recipe: Recipe;
  onPress?: () => void;
}

export function RecipeCard({
  recipe,
  onPress,
}: RecipeCardProps) {
  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
    >
      <Image
        source={{ uri: recipe.image }}
        style={styles.image}
        contentFit="cover"
      />

      <View style={styles.content}>
        <Text style={styles.title}>
          {recipe.title}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 16,
    elevation: 3,
  },

  image: {
    width: "100%",
    height: 180,
  },

  content: {
    padding: 16,
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
  },
});