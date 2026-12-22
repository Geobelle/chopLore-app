import profile from "@/assets/images/profile.jpg";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import { FlatList, Image, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FeaturedStory from "../../../components/homeComponents/featuredStory";
import RecentStories from "../../../components/homeComponents/recentstories";
import ReciepeCard from "../../../components/homeComponents/recipeCard";
import { quickLore, recipes } from "../../../constants/staticData";

const Home = () => {
  const [randomRecipes] = useState(() =>
    [...recipes].sort(() => Math.random() - 0.5).slice(0, 2),
  );

  const [randomRecents] = useState(() =>
    [...recipes].sort(() => Math.random() - 0.5).slice(0, 5),
  );

  const [recentStories] = useState(() =>
    [...quickLore].sort(() => Math.random() - 0.5).slice(0, 4),
  );

  return (
    <SafeAreaView className="flex-1 p-5 bg-background">
      <FlatList
        data={randomRecipes}
        renderItem={({ item }) => <ReciepeCard {...item} />}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{
          justifyContent: "space-between",
          gap: 12,
          marginBottom: 10,
          marginTop: 20,
        }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            {/* Header */}
            <View className="flex-row items-center justify-between">
              <Text className="text-4xl font-heading-bold text-primary">
                ChopLore
              </Text>

              <Image
                source={profile}
                style={{ width: 40, height: 40 }}
                resizeMode="contain"
                className="rounded-full"
              />
            </View>

            {/* Greeting */}
            <View>
              <Text className="text-xl font-heading text-text">
                Good morning, Georgina
              </Text>
              <Text className="font-body-medium text-text">
                What would you like to explore today?
              </Text>
            </View>

            {/* Search */}
            <Pressable
              onPress={() => {
                router.push("/search");
              }}
              className="flex-row items-center h-14 px-4 border border-card rounded-2xl bg-surface mt-4 gap-3"
            >
              <Ionicons name="search" size={24} color="#873F30" />

              <Text className="text-sm font-body text-[#B7B7B7]">
                Search ChopLore
              </Text>
            </Pressable>

            {/* Featured Story */}
            <FeaturedStory />

            {/* Popular Recipes Title */}
            <View className="flex-row items-center justify-between mt-5">
              <Text className="text-2xl font-heading-bold text-text">
                Popular Recipes
              </Text>

              <View className="flex-row items-center gap-1">
                <Text className="font-body-medium text-primary">view all</Text>
                <Ionicons name="arrow-forward" size={24} color="#873F30" />
              </View>
            </View>
          </View>
        }
        ListFooterComponent={
          <View className="mt-5">
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-2xl font-heading-bold text-text">
                Recent Recipes
              </Text>

              <View className="flex-row items-center gap-1">
                <Text className="font-body-medium text-primary">view all</Text>
                <Ionicons name="arrow-forward" size={24} color="#873F30" />
              </View>
            </View>

            {/* Recent Recipes List */}
            <FlatList
              data={randomRecents}
              renderItem={({ item }) => <ReciepeCard {...item} />}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 12, marginBottom: 20 }}
            />
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-2xl font-heading-bold text-text">
                Recent Stories
              </Text>

              <View className="flex-row items-center gap-1">
                <Text className="font-body-medium text-primary">view all</Text>
                <Ionicons name="arrow-forward" size={24} color="#873F30" />
              </View>
            </View>

            <FlatList
              data={recentStories}
              renderItem={({ item }) => <RecentStories {...item} />}
              keyExtractor={(item) => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 12, marginBottom: 40 }}
            />
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default Home;
