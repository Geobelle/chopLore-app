import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import { recipes } from "../../../constants/staticData";
import ReciepeCard from "../../homeComponents/recipeCard";
import RecipesBydietary from "../recipesByCategoryPageComponent/recipesBydietary";
import FeaturedRecipe from "./featuredRecipe";
import QuickCartegories from "./quickCategories";

const ExploreRecipes = () => {
  const [randomRecents] = useState(() =>
    [...recipes].sort(() => Math.random() - 0.5).slice(0, 5),
  );
  const [popularRecipe] = useState(() =>
    [...recipes].sort(() => Math.random() - 0.5).slice(0, 2),
  );

  return (
    <View>
      <Pressable
        onPress={() => {
          router.push("/recipes/search");
        }}
        className="flex-row items-center h-14 px-4 border border-card rounded-2xl bg-surface mt-2 gap-3"
      >
        <Ionicons name="search" size={24} color="#873F30" />

        <Text className="text-sm font-body text-[#B7B7B7]">
          Search ChopLore
        </Text>
      </Pressable>
      <FeaturedRecipe />
      <QuickCartegories />
      <View className="flex-row items-center justify-between mb-4 mt-10">
        <Text className="text-2xl font-heading-bold text-text">
          Recent Recipes
        </Text>

        <View className="flex-row items-center gap-1">
          <Text className="font-body-medium text-primary">view all</Text>
          <Ionicons name="arrow-forward" size={24} color="#873F30" />
        </View>
      </View>

      <FlatList
        data={randomRecents}
        renderItem={({ item }) => <ReciepeCard {...item} />}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 12 }}
      />

      <View className="flex-row items-center justify-between mb-4 mt-10">
        <Text className="text-2xl font-heading-bold text-text">
          Popular Recipes
        </Text>

        <View className="flex-row items-center gap-1">
          <Text className="font-body-medium text-primary">view all</Text>
          <Ionicons name="arrow-forward" size={24} color="#873F30" />
        </View>
      </View>

      <FlatList
        data={popularRecipe}
        renderItem={({ item }) => <ReciepeCard {...item} />}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 12, marginBottom: 0 }}
      />
      <RecipesBydietary />
    </View>
  );
};

export default ExploreRecipes;
