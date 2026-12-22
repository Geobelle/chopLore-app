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

import SearchBar from "../../../../components/searchBar";
import StoriesCard from "../../../../components/storiesComponents/storiesCard";

import { quickLore } from "../../../../constants/staticData";

const Search = () => {
  const [searchText, setSearchText] = useState("");

  const filteredStories = quickLore.filter((story) => {
    const search = searchText.trim().toLowerCase();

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
            data={filteredStories}
            renderItem={({ item }) => <StoriesCard {...item} />}
            keyExtractor={(item) => item.id}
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
                    No stories found.
                  </Text>
                </View>
              ) : (
                <View className="items-center mt-10">
                  <Ionicons name="book-outline" size={40} color="#C77B50" />
                  <Text className="font-heading-medium text-text text-lg mt-3">
                    Discover food stories
                  </Text>
                  <Text className="font-body text-muted text-center mt-2">
                    Search for dishes, regions, or cultural stories.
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
