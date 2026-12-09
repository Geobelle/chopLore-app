import { Text, View } from "react-native";
import RecipesByDishType from "./recipesByDishType";
import RecipesByMealType from "./recipesByMealType";
import RecipesBydietary from "./recipesBydietary";

const RecipesByCategory = () => {
  return (
    <View>
      <Text className="text-2xl font-heading-bold text-primary">
        Browse All Categories
      </Text>
      <Text className="font-body text-text">
        Find recipes by meal type or dish type.
      </Text>
      <RecipesByMealType />
      <RecipesByDishType />
      <RecipesBydietary />
    </View>
  );
};

export default RecipesByCategory;
