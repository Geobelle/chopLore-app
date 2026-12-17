import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { FlatList, Image, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ReciepeCard from "../../../../../components/homeComponents/recipeCard";
import RegionalMealTypeCategories from "../../../../../components/recipeComponents/recipesByRegionPageComponents/regionalMealTypeCategories";
import StoriesCard from "../../../../../components/storiesComponents/storiesCard";
import {
  quickLore,
  recipes,
  regionsDetials,
} from "../../../../../constants/staticData";

const Region = () => {
  const { id, name } = useLocalSearchParams<{
    id: string;
    name: string;
  }>();

  const selectedRegion = regionsDetials.find((item) => item.id === id);

  const [randomRecipes] = useState(() =>
    [...recipes]
      .filter((recipe) =>
        Array.isArray(recipe.region)
          ? recipe.region.includes(selectedRegion?.name ?? "")
          : recipe.region === selectedRegion?.name,
      )
      .sort(() => Math.random() - 0.5)
      .slice(0, 2),
  );

  const [specificCategory, setSpecificCategory] = useState("all");
  const regionalRecipe = useMemo(() => {
    return recipes.filter((recipe) => {
      const matchesRegion = Array.isArray(recipe.region)
        ? recipe.region.includes(selectedRegion?.name ?? "")
        : recipe.region === selectedRegion?.name;

      const matchesCategory =
        specificCategory === "all" || recipe.category === specificCategory;

      return matchesRegion && matchesCategory;
    });
  }, [selectedRegion, specificCategory]);

  const [randomLore] = useState(() =>
    [...quickLore]
      .filter((quickLore) =>
        Array.isArray(quickLore.region)
          ? quickLore.region.includes(selectedRegion?.name ?? "")
          : quickLore.region === selectedRegion?.name,
      )
      .sort(() => Math.random() - 0.5)
      .slice(0, 1),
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
            <Ionicons
              name="arrow-back"
              size={30}
              color="#873F30"
              onPress={() => router.back()}
            />

            <View className="rounded-3xl mt-10 h-60 overflow-hidden relative">
              {selectedRegion && (
                <Image
                  source={selectedRegion.image}
                  className="absolute w-full h-full"
                  resizeMode="cover"
                />
              )}
              <View className="p-4  absolute inset-0 bg-black/30 flex justify-center">
                <View className=" h-full justify-end gap-2 ">
                  <Text className="tracking-widest text-card font-heading">
                    NIGERIA
                  </Text>
                  <Text className="font-heading-bold  text-card text-3xl ">
                    {name}
                  </Text>
                  <Text className="text-card font-body-semibold">
                    {selectedRegion?.states.join(", ")}
                  </Text>
                  <Text className="text-card font-body-medium ">
                    {selectedRegion?.description}
                  </Text>
                </View>
              </View>
            </View>

            <View className="flex flex-row justify-between gap-2 mt-4  ">
              <View className="gap-2 w-[31%] bg-card p- rounded-2xl">
                <Text className="text-center text-primary font-body-semibold text-xl">
                  120
                </Text>
                <Text className="text-center text-secondary font-body">
                  Recipes
                </Text>
              </View>
              <View className=" px-6 gap-2 w-[31%] bg-card p-2 rounded-2xl">
                <Text className="text-center text-primary font-body-semibold text-xl">
                  12
                </Text>
                <Text className="text-center text-secondary font-body">
                  Stories
                </Text>
              </View>
              <View className="gap-2 w-[31%] bg-card p-2 rounded-2xl">
                <Text className="text-center text-primary font-body-semibold text-xl">
                  12
                </Text>
                <Text className="text-center text-secondary font-body">
                  Contributors
                </Text>
              </View>
            </View>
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
          <View>
            <View className="flex-row items-center justify-between mt-5">
              <Text className="text-2xl font-heading-bold text-text">
                Food Stories
              </Text>

              <View className="flex-row items-center gap-1">
                <Text className="font-body-medium text-primary">view all</Text>
                <Ionicons name="arrow-forward" size={24} color="#873F30" />
              </View>
            </View>

            <FlatList
              data={randomLore}
              renderItem={({ item }) => <StoriesCard {...item} />}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ padding: 20 }}
            />

            <Text className="text-2xl mt-8 font-heading-bold text-text">
              Recipes from the south
            </Text>

            <RegionalMealTypeCategories
              selectedCategory={specificCategory}
              onSelectCategory={setSpecificCategory}
            />
            <FlatList
              data={regionalRecipe}
              renderItem={({ item }) => <ReciepeCard {...item} />}
              keyExtractor={(item) => item.id}
              numColumns={2}
              columnWrapperStyle={{
                justifyContent: "space-between",
                gap: 12,
                marginBottom: 40,
                marginTop: 20,
              }}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={
                <Text className="my-10 text-center text-text font-body-semibold text-lg">
                  No Recipes In This Category
                </Text>
              }
            />
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default Region;
