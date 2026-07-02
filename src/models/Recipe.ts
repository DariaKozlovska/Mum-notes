export interface Recipe {
  id: string;
  title: string;
  category: "breakfast" | "lunch" | "dinner" | "snack";

  image?: string;
  link?: string;

  ingredients?: string;
  description?: string;

  createdAt: string;
}