import { useEffect } from "react";

import { CATEGORIES } from "@/constants/categories";
import type { RecipeCategory } from "@/models/Recipe";
import { useRecipeStore } from "@/store/recipeStore";

export function useRecipesViewModel(categoryId: RecipeCategory) {
  const category = CATEGORIES.find(
    (item) => item.id === categoryId
  );

  const recipes = useRecipeStore(
    (state) => state.searchResults
  );

  const loading = useRecipeStore(
    (state) => state.loading
  );

  const error = useRecipeStore(
    (state) => state.error
  );

  const loadCategory = useRecipeStore(
    (state) => state.loadCategory
  );

  useEffect(() => {
    loadCategory(categoryId);
  }, [categoryId]);

  return {
    title: category?.title ?? "",
    recipes,
    loading,
    error,
  };
}