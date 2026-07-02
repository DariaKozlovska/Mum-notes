import { View, FlatList } from "react-native";

export default function RecipesScreen() {
  return (
    <View>
      <FlatList
        data={[]}
        renderItem={() => null}
      />
    </View>
  );
}