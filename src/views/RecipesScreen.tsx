import { ScreenContainer } from "@/components/ScreenContainer";
import { ScreenTitle } from "@/components/ScreenTitle";
import type { RecipeCategory } from "@/models/Recipe";
import { useRecipesViewModel } from "@/viewmodels/RecipesViewModel";

interface RecipesScreenProps {
  categoryId: RecipeCategory;
}

export default function RecipesScreen({ categoryId }: RecipesScreenProps) {
  const viewModel = useRecipesViewModel(categoryId);

  return (
    <ScreenContainer centered>
      <ScreenTitle>{viewModel.title}</ScreenTitle>
    </ScreenContainer>
  );
}
