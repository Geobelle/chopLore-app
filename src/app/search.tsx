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

import RecipeCard from "../../components/homeComponents/recipeCard";
import SearchBar from "../../components/searchBar";
import StoriesCard from "../../components/storiesComponents/storiesCard";

import { quickLore, recipes } from "../../constants/staticData";

// Each row can contain either two recipes or one full-width story.
type SearchRow =
  | { type: "recipes"; items: (typeof recipes)[number][] }
  | { type: "story"; item: (typeof quickLore)[number] };

const Search = () => {
  const [searchText, setSearchText] = useState("");

  const search = searchText.trim().toLowerCase();

  // Search recipes
  const filteredRecipes = recipes.filter((recipe) => {
    if (!search) return false;

    const regions = Array.isArray(recipe.region)
      ? recipe.region.join(" ")
      : (recipe.region ?? "");

    const ingredients = (recipe.ingredients ?? [])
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

  // Search food stories
  const filteredStories = quickLore.filter((story) => {
    if (!search) return false;

    const regions = Array.isArray(story.region)
      ? story.region.join(" ")
      : story.region;

    return (
      story.title.toLowerCase().includes(search) ||
      story.dishName.toLowerCase().includes(search) ||
      story.description.toLowerCase().includes(search) ||
      story.ethnicGroup.toLowerCase().includes(search) ||
      regions.toLowerCase().includes(search)
    );
  });

  // Arrange results into rows
  const searchRows: SearchRow[] = [];

  // Recipes: two per row
  for (let i = 0; i < filteredRecipes.length; i += 2) {
    searchRows.push({
      type: "recipes",
      items: filteredRecipes.slice(i, i + 2),
    });
  }

  // Stories: one per row, taking the full width
  filteredStories.forEach((story) => {
    searchRows.push({
      type: "story",
      item: story,
    });
  });

  return (
    <SafeAreaView className="flex-1 bg-background p-5">
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <View className="flex-1">
          {/* Header */}
          <Pressable
            onPress={() => router.back()}
            className="flex-row w-8 items-center  mb-5"
          >
            <Ionicons name="arrow-back" size={24} color="#49352D" />
          </Pressable>

          {/* Search Bar */}
          <View className="mb-5">
            <SearchBar value={searchText} onChangeText={setSearchText} />
          </View>

          {/* Search Results */}
          <FlatList
            data={searchRows}
            keyExtractor={(row, index) =>
              row.type === "recipes"
                ? `recipes-${row.items[0].id}`
                : `story-${row.item.id}`
            }
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{
              paddingBottom: 30,
              flexGrow: 1,
            }}
            renderItem={({ item }) => {
              // Recipe row: two columns
              if (item.type === "recipes") {
                return (
                  <View className="flex-row gap-3 mb-4">
                    {item.items.map((recipe) => (
                      <View key={recipe.id} className="flex-1">
                        <RecipeCard {...recipe} />
                      </View>
                    ))}

                    {/* Keep an even layout for the last recipe */}
                    {item.items.length === 1 && <View className="flex-1" />}
                  </View>
                );
              }

              // Story row: full width
              return (
                <View className="mb-4">
                  <StoriesCard {...item.item} />
                </View>
              );
            }}
            ListEmptyComponent={
              search.length > 0 ? (
                <View className="items-center mt-10">
                  <Ionicons name="search-outline" size={36} color="#C77B50" />
                  <Text className="font-body text-text mt-3">
                    No recipes or stories found.
                  </Text>
                </View>
              ) : (
                <View className="items-center mt-10">
                  <Ionicons name="search-outline" size={40} color="#C77B50" />
                  <Text className="font-heading-medium text-text text-lg mt-3">
                    Explore ChopLore
                  </Text>
                  <Text className="font-body text-muted text-center mt-2">
                    Discover Nigerian recipes and the stories behind them.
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
