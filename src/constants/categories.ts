import type { RecipeCategory } from "@/models/Recipe";

export interface RecipeCategoryItem {
  id: RecipeCategory;
  title: string;
}

export const CATEGORIES = [
  {
    id: "breakfast",
    title: "🍳 Завтрак",
  },
  {
    id: "lunch",
    title: "🍲 Обед",
  },
  {
    id: "snack",
    title: "🍎 Снек",
  },
  {
    id: "dinner",
    title: "🍽️ Ужин",
  },
] satisfies RecipeCategoryItem[];
