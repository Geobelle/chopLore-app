import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ExploreRecipes from "../../../../components/recipeComponents/explorePageComponent/exploreRecipes";
import RecipeCategory from "../../../../components/recipeComponents/recipePageCategory";
import RecipesByCategory from "../../../../components/recipeComponents/recipesByCategoryPageComponent/recipesByCategory";
import RecipesByRegion from "../../../../components/recipeComponents/recipesByRegionPageComponents/recipesByRegion";

export default function Recipes() {
  const [specificCategory, setSpecificCategory] = useState("explore");

  return (
    <SafeAreaView className="flex-1 p-5 bg-background">
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text className="text-4xl font-heading-bold text-primary">Recipes</Text>
        {specificCategory === "explore" && (
          <Text className="font-body-medium w-2/3 text-text">
            Discover Nigerian recipes, from everyday favourites to special
            dishes.
          </Text>
        )}
        <RecipeCategory
          selectedCategory={specificCategory}
          onSelectCategory={setSpecificCategory}
        />
        <View className="flex-1 mt-5">
          {specificCategory === "explore" && <ExploreRecipes />}

          {specificCategory === "category" && <RecipesByCategory />}

          {specificCategory === "region" && <RecipesByRegion />}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
