import { create } from "zustand";

interface RecipeStore {
  recipes: any[];

  addRecipe: (recipe: any) => void;
  removeRecipe: (id: string) => void;
}

export const useRecipeStore = create<RecipeStore>((set) => ({
  recipes: [],

  addRecipe: (recipe) =>
    set((state) => ({
      recipes: [...state.recipes, recipe],
    })),

  removeRecipe: (id) =>
    set((state) => ({
      recipes: state.recipes.filter(
        (recipe) => recipe.id !== id
      ),
    })),
}));