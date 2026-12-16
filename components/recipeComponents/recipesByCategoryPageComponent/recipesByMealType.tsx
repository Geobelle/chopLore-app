import { router } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";
import recipeImages from "../../../constants/recipeImages";
import { recipes } from "../../../constants/staticData";

const mealType = [
  { name: "Breakfast", id: "Breakfast", image: recipeImages.akara },
  { name: "Lunch", id: "Lunch", image: recipeImages.jollof },
  { name: "Dinner", id: "Dinner", image: recipeImages.bangaSoup },
];

const RecipesByMealType = () => {
  return (
    <View className="mt-4">
      <Text className="text-xl font-heading-bold text-text">By Meal Type</Text>

      <View className="flex-row gap-4 justify-center">
        {mealType.map((item) => {
          const recipeCount = recipes.filter(
            (recipe) => recipe.mealType === item.id,
          ).length;

          return (
            <Pressable
              key={item.id}
              onPress={() =>
                router.push({
                  pathname: "/(tabs)/recipes/categories/[id]",
                  params: { id: item.id, name: item.name },
                })
              }
              className="bg-white rounded-3xl mt-4 w-[30%] border border-border overflow-hidden"
            >
              <Image
                source={item.image}
                style={{ width: "100%", height: 80 }}
                resizeMode="cover"
              />

              <View className="py-3 px-2 justify-between">
                <Text className="font-heading-medium w-2/3 text-text text-base">
                  {item.name}
                </Text>

                <Text className="font-body w-2/3 text-muted text-sm">
                  {recipeCount} recipes
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

export default RecipesByMealType;
