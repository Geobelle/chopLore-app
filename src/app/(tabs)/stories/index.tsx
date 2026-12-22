import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FeaturedStory from "../../../../components/homeComponents/featuredStory";
import RegionalStoriesCategory from "../../../../components/storiesComponents/regionalStories";
import StoriesCard from "../../../../components/storiesComponents/storiesCard";
import StoriesCategory from "../../../../components/storiesComponents/storiesTypeCategories";
import { quickLore } from "../../../../constants/staticData";

const Stories = () => {
  const [specificCategory, setSpecificCategory] = useState("all");

  return (
    <SafeAreaView className="flex-1 bg-background">
      <FlatList
        data={quickLore}
        renderItem={({ item }) => <StoriesCard {...item} />}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, paddingBottom: 50 }}
        ListHeaderComponent={
          <View>
            <View className="flex-row justify-between items-center">
              <Text className="text-4xl font-heading-bold text-primary">
                Food Stories
              </Text>
              <Pressable
                onPress={() => {
                  router.push("/stories/search");
                }}
                className="border-2 border-card rounded-2xl p-3  items-center justify-center"
              >
                <Ionicons name="search" size={28} color="#873F30" />
              </Pressable>
            </View>

            <Text className="font-body-medium w-2/3 text-text">
              Discover the people and cultural stories behind Nigerian food.
            </Text>

            <FeaturedStory />

            <View className="mt-8">
              <View className="flex-row justify-between">
                <Text className="font-heading-bold text-primary text-2xl">
                  Explore by Region
                </Text>

                <View className="flex-row gap-2 items-center">
                  <Text className="text-text font-body-semibold">See all</Text>
                  <Ionicons name="arrow-forward" size={24} color="#873F30" />
                </View>
              </View>

              <RegionalStoriesCategory />
            </View>

            <View className="mt-4">
              <StoriesCategory
                selectedCategory={specificCategory}
                onSelectCategory={setSpecificCategory}
              />
            </View>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default Stories;
