import { router } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";
import recipeImages from "../../../constants/recipeImages";
import { recipes } from "../../../constants/staticData";

const DishType = [
  { name: "Rice Dishes", id: "rice dishes", image: recipeImages.jollof },
  { name: "Soup Dishes", id: "soups", image: recipeImages.bangaSoup },
  {
    name: "Stews & sauces",
    id: "stews & sauces",
    image: recipeImages.tomatoStew,
  },
  { name: "Swallows", id: "swallows", image: recipeImages.eba },
  { name: "Snacks", id: "snacks", image: recipeImages.puffPuff },
  { name: "Drinks", id: "drinks", image: recipeImages.zobo },
  { name: "Tuber Dishes", id: "tuber dishes", image: recipeImages.yamPorridge },
  {
    name: "Grills & Roasts",
    id: "grills & roast",
    image: recipeImages.grilledFish,
  },
  { name: "Bean Dishes", id: "bean dishes", image: recipeImages.akara },
];

const RecipesByDishType = () => {
  return (
    <View className="mt-6">
      <Text className="text-xl font-heading-bold text-text">By Dish Type</Text>

      <View className="flex-row flex-wrap gap-4 justify-center">
        {DishType.map((item) => {
          const recipeCount = recipes.filter(
            (recipe) => recipe.category === item.id,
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
              className="bg-card rounded-3xl mt-4 w-[31%] border border-border overflow-hidden"
            >
              <Image
                source={item.image}
                style={{ width: "100%", height: 80 }}
                resizeMode="cover"
              />

              <View className="py-3 px-2 justify-between">
                <Text className="font-heading-medium w-2/3 text-text text-base ">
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

export default RecipesByDishType;

export const recipeCategories = ["bean dishes"];
