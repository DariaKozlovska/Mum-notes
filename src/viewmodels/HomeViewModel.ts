import { CATEGORIES } from "@/constants/categories";

export function useHomeViewModel() {
  return {
    title: "Мамин блокнот",
    categories: CATEGORIES,
  };
}
