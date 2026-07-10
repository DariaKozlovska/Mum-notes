import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";

import type { Recipe, RecipeCategory } from "@/models/Recipe";
import { recipeService } from "@/services/recipeService";

const STORAGE_KEY = "@recipes";

interface RecipeStore {
  /**
   * Личная книга рецептов пользователя
   */
  recipes: Recipe[];

  /**
   * Рецепты, полученные из TheMealDB
   */
  searchResults: Recipe[];

  loading: boolean;
  error: string | null;

  /**
   * Загружает локальные рецепты
   */
  loadRecipes: () => Promise<void>;

  /**
   * Загружает рецепты выбранной категории
   */
  loadCategory: (category: RecipeCategory) => Promise<void>;

  /**
   * Поиск по TheMealDB
   */
  searchRecipes: (query: string) => Promise<void>;

  /**
   * Импорт рецепта в локальную коллекцию
   */
  importRecipe: (recipe: Recipe) => Promise<void>;

  /**
   * Удаление рецепта из локальной коллекции
   */
  removeRecipe: (id: string) => Promise<void>;

  /**
   * Очистить результаты поиска
   */
  clearSearch: () => void;
}

export const useRecipeStore = create<RecipeStore>((set, get) => ({
  recipes: [],

  searchResults: [],

  loading: false,

  error: null,

  async loadRecipes() {
    try {
      const json = await AsyncStorage.getItem(STORAGE_KEY);

      if (!json) {
        return;
      }

      set({
        recipes: JSON.parse(json),
      });
    } catch {
      set({
        error: "Не удалось загрузить локальные рецепты",
      });
    }
  },

  async loadCategory(category) {
    try {
      set({
        loading: true,
        error: null,
      });

      const recipes =
        await recipeService.getRecipesForAppCategory(category);

      set({
        searchResults: recipes,
        loading: false,
      });
    } catch {
      set({
        loading: false,
        error: "Не удалось загрузить рецепты",
      });
    }
  },

  async searchRecipes(query) {
    try {
      set({
        loading: true,
        error: null,
      });

      const recipes = await recipeService.searchRecipes(query);

      set({
        searchResults: recipes,
        loading: false,
      });
    } catch {
      set({
        loading: false,
        error: "Ошибка поиска",
      });
    }
  },

  async importRecipe(recipe) {
    const exists = get().recipes.some(
      (item) => item.id === recipe.id
    );

    if (exists) {
      return;
    }

    const recipes = [...get().recipes, recipe];

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(recipes)
    );

    set({
      recipes,
    });
  },

  async removeRecipe(id) {
    const recipes = get().recipes.filter(
      (recipe) => recipe.id !== id
    );

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(recipes)
    );

    set({
      recipes,
    });
  },

  clearSearch() {
    set({
      searchResults: [],
    });
  },
}));