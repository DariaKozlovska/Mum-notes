import React from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
} from "react-native";

import { RecipeCard } from "@/components/RecipeCard";
import { ScreenContainer } from "@/components/ScreenContainer";
import { ScreenTitle } from "@/components/ScreenTitle";
import type { RecipeCategory } from "@/models/Recipe";
import { useRecipesViewModel } from "@/viewmodels/RecipesViewModel";

interface RecipesScreenProps {
  categoryId: RecipeCategory;
}

export default function RecipesScreen({
  categoryId,
}: RecipesScreenProps) {
  const viewModel = useRecipesViewModel(categoryId);

  if (viewModel.loading) {
    return (
      <ScreenContainer centered>
        <ActivityIndicator size="large" />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      <ScreenTitle style={styles.title}>
        {viewModel.title}
      </ScreenTitle>

      <FlatList
        data={viewModel.recipes}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <RecipeCard recipe={item} />
        )}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: {
    marginBottom: 20,
  },
});