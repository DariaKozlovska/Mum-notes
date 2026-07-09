import React from "react";
import { StyleSheet } from "react-native";
import { router } from "expo-router";

import { CategoryButtonList } from "@/components/CategoryButtonList";
import { ScreenContainer } from "@/components/ScreenContainer";
import { ScreenTitle } from "@/components/ScreenTitle";
import { useHomeViewModel } from "@/viewmodels/HomeViewModel";

export default function HomeScreen() {
  const viewModel = useHomeViewModel();

  return (
    <ScreenContainer centered>
      <ScreenTitle style={styles.title}>
        {viewModel.title}
      </ScreenTitle>

      <CategoryButtonList
        categories={viewModel.categories}
        buttonColor="#FFB84D"
        buttonSize="large"
        onSelectCategory={(category) =>
            router.push({
              pathname: "/[category]",
              params: { category: category.id },
            })
        }
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: {
    marginBottom: 40,
  },
});
