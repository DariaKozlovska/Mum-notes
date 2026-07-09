import { create } from "zustand";

import type { Recipe } from "@/models/Recipe";

interface RecipeStore {
  recipes: Recipe[];

  removeRecipe: (id: string) => void;
}

export const useRecipeStore = create<RecipeStore>((set) => ({
  recipes: [],

  removeRecipe: (id) =>
    set((state) => ({
      recipes: state.recipes.filter(
        (recipe) => recipe.id !== id
      ),
    })),
}));
