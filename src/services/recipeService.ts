import { api } from "./api";

import type { Recipe, RecipeCategory } from "@/models/Recipe";

interface MealDTO {
  idMeal: string;
  strMeal: string;
  strCategory: string;
  strInstructions: string;
  strMealThumb: string;
  strYoutube: string;

  [key: string]: string | null;
}

interface MealsResponse {
  meals: MealDTO[] | null;
}

function mapCategory(category: string): RecipeCategory {
  switch (category.toLowerCase()) {
    case "breakfast":
      return "breakfast";

    case "dessert":
      return "snack";

    case "starter":
    case "side":
      return "lunch";

    default:
      return "dinner";
  }
}

function getIngredients(meal: MealDTO): string[] {
  const ingredients: string[] = [];

  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];

    if (ingredient && ingredient.trim()) {
      ingredients.push(
        `${measure?.trim() ?? ""} ${ingredient.trim()}`.trim()
      );
    }
  }

  return ingredients;
}

function mapMealToRecipe(meal: MealDTO): Recipe {
  return {
    id: meal.idMeal,

    title: meal.strMeal,

    category: mapCategory(meal.strCategory),

    image: meal.strMealThumb,

    link: meal.strYoutube || undefined,

    description: meal.strInstructions,

    ingredients: getIngredients(meal),

    createdAt: new Date().toISOString(),

    source: "themealdb",
  };
}

export const recipeService = {
  async getRecipe(id: string): Promise<Recipe | null> {
    const data = await api<MealsResponse>(
      `/lookup.php?i=${id}`
    );

    if (!data.meals) {
      return null;
    }

    return mapMealToRecipe(data.meals[0]);
  },

  async getRandomRecipe(): Promise<Recipe | null> {
    const data = await api<MealsResponse>(
      "/random.php"
    );

    if (!data.meals) {
      return null;
    }

    return mapMealToRecipe(data.meals[0]);
  },

  async searchRecipes(query: string): Promise<Recipe[]> {
    const data = await api<MealsResponse>(
      `/search.php?s=${encodeURIComponent(query)}`
    );

    if (!data.meals) {
      return [];
    }

    return data.meals.map(mapMealToRecipe);
  },

  async getRecipesByCategory(category: string): Promise<Recipe[]> {
    const data = await api<MealsResponse>(
      `/filter.php?c=${encodeURIComponent(category)}`
    );

    if (!data.meals) {
      return [];
    }

    const recipes = await Promise.all(
      data.meals.map((meal) => this.getRecipe(meal.idMeal))
    );

    return recipes.filter(
      (recipe): recipe is Recipe => recipe !== null
    );
  },

  async getRecipesForAppCategory(
    category: RecipeCategory
  ): Promise<Recipe[]> {
    const categoryMap: Record<
      RecipeCategory,
      string[]
    > = {
      breakfast: ["Breakfast"],

      lunch: ["Starter", "Side"],

      dinner: [
        "Beef",
        "Chicken",
        "Pork",
        "Seafood",
        "Lamb",
        "Goat",
        "Pasta",
        "Vegetarian",
        "Vegan",
      ],

      snack: ["Dessert"],
    };

    const recipes = await Promise.all(
      categoryMap[category].map((mealCategory) =>
        this.getRecipesByCategory(mealCategory)
      )
    );

    return recipes.flat();
  },
};