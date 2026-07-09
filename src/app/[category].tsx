import { Redirect, Stack, router, useLocalSearchParams } from "expo-router";

import { HeaderTextButton } from "@/components/HeaderTextButton";
import { CATEGORIES } from "@/constants/categories";
import type { RecipeCategory } from "@/models/Recipe";
import RecipesScreen from "@/views/RecipesScreen";

export default function CategoryRoute() {
  const { category } = useLocalSearchParams<{ category: string }>();
  const categoryId = category as RecipeCategory;
  const categoryConfig = CATEGORIES.find((item) => item.id === categoryId);

  if (!categoryConfig) {
    return <Redirect href="/" />;
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: categoryConfig.title,
          headerBackVisible: false,
          headerLeft: () => (
            <HeaderTextButton
              title="Назад"
              onPress={() => {
                if (router.canGoBack()) {
                  router.back();
                  return;
                }

                router.replace("/");
              }}
            />
          ),
        }}
      />
      <RecipesScreen categoryId={categoryId} />
    </>
  );
}
