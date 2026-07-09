import { CATEGORIES } from "@/constants/categories";
import type { RecipeCategory } from "@/models/Recipe";

export function useRecipesViewModel(categoryId: RecipeCategory) {
  const category = CATEGORIES.find((item) => item.id === categoryId);

  return {
    title: category?.title ?? "",
  };
}
