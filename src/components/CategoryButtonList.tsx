import { StyleSheet, View } from "react-native";

import { AppButton } from "@/components/AppButton";
import type { RecipeCategoryItem } from "@/constants/categories";

interface CategoryButtonListProps {
  categories: RecipeCategoryItem[];
  buttonColor?: string;
  buttonSize?: "small" | "medium" | "large";
  onSelectCategory: (category: RecipeCategoryItem) => void;
}

export function CategoryButtonList({
  categories,
  buttonColor = "#FFB84D",
  buttonSize = "large",
  onSelectCategory,
}: CategoryButtonListProps) {
  return (
    <View style={styles.container}>
      {categories.map((category) => (
        <AppButton
          key={category.id}
          title={category.title}
          color={buttonColor}
          size={buttonSize}
          onPress={() => onSelectCategory(category)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 15,
    width: "100%",
  },
});
