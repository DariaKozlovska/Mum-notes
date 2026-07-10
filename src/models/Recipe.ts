export type RecipeCategory =
  | "breakfast"
  | "lunch"
  | "dinner"
  | "snack";

export interface Recipe {
  id: string;

  title: string;
  category: RecipeCategory;

  image?: string;
  link?: string;

  ingredients: string[];
  description: string;

  createdAt: string;

  source: "local" | "themealdb";
}