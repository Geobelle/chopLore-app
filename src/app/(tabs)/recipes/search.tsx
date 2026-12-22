import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
  FlatList,
  Keyboard,
  Pressable,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import RecipeCard from "../../../../components/homeComponents/recipeCard";
import SearchBar from "../../../../components/searchBar";

import { recipes } from "../../../../constants/staticData";

const Search = () => {
  const [searchText, setSearchText] = useState("");

  const filteredRecipes = recipes.filter((recipe) => {
    const search = searchText.trim().toLowerCase();

    if (!search) return false;

    const regions = Array.isArray(recipe.region)
      ? recipe.region.join(" ")
      : recipe.region;

    const ingredients = recipe.ingredients
      .map((ingredient) => ingredient.name)
      .join(" ");

    return (
      recipe.name.toLowerCase().includes(search) ||
      recipe.description.toLowerCase().includes(search) ||
      recipe.category.toLowerCase().includes(search) ||
      regions.toLowerCase().includes(search) ||
      ingredients.toLowerCase().includes(search)
    );
  });

  return (
    <SafeAreaView className="flex-1 bg-background p-5">
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View className="flex-1">
          {/* Header */}
          <Pressable
            onPress={() => router.back()}
            className="flex-row w-8 items-center mb-5"
          >
            <Ionicons name="arrow-back" size={24} color="#49352D" />
          </Pressable>

          {/* Search Bar */}
          <View className="mb-5">
            <SearchBar value={searchText} onChangeText={setSearchText} />
          </View>

          {/* Search Results */}
          <FlatList
            data={filteredRecipes}
            renderItem={({ item }) => (
              <View className="flex-1 mb-6">
                <RecipeCard {...item} />
              </View>
            )}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={{
              justifyContent: "space-between",
              gap: 12,
            }}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{
              paddingBottom: 30,
              flexGrow: 1,
            }}
            ListEmptyComponent={
              searchText.trim().length > 0 ? (
                <View className="items-center mt-10">
                  <Ionicons name="search-outline" size={36} color="#C77B50" />
                  <Text className="text-center font-body text-text mt-3">
                    No recipes found.
                  </Text>
                </View>
              ) : (
                <View className="items-center mt-10">
                  <Ionicons
                    name="restaurant-outline"
                    size={40}
                    color="#C77B50"
                  />
                  <Text className="font-heading-medium text-text text-lg mt-3">
                    Discover Nigerian recipes
                  </Text>
                  <Text className="font-body text-muted text-center mt-2">
                    Search for dishes, ingredients, categories, or regions.
                  </Text>
                </View>
              )
            }
          />
        </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
};

export default Search;
