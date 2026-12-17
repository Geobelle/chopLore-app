import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { recipes } from "../../../../../constants/staticData";

const Recipe = () => {
  const { id } = useLocalSearchParams<{
    id: string;
  }>();
  const [showAllIngredients, setShowAllIngredients] = useState(false);
  const [showAllPreparation, setShowAllPreparation] = useState(false);
  const selectedRecipe = recipes.find((item) => item.id === id);
  return (
    <SafeAreaView className="flex-1 p-5 bg-background">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="rounded-3xl  h-60 overflow-hidden relative">
          <Image
            source={selectedRecipe?.image}
            className="absolute w-full h-full"
            resizeMode="cover"
          />
          <View className="p-4  absolute inset-0 bg-black/30 flex ">
            <View className="  flex-row justify-between items-start">
              <Ionicons
                name="arrow-back-circle"
                size={40}
                color="#fdfcfb"
                onPress={() => router.back()}
              />

              <View className="flex-row gap-4 ">
                <View className="bg-background flex-row items-center p-2 rounded-full gap-2">
                  <Ionicons name="heart" size={24} color="#FF0000" />
                  <Text>1.2K</Text>
                </View>
                <View className="bg-background p-2 rounded-full">
                  <Ionicons name="bookmark-outline" size={24} color="#873F30" />
                </View>
                <View className="bg-background p-2 rounded-full">
                  <Ionicons name="share-outline" size={24} color="#873F30" />
                </View>
              </View>
            </View>
          </View>
        </View>
        <View className="mt-4">
          <Text className="text-3xl font-heading-bold text-primary">
            {selectedRecipe?.name}
          </Text>
          <View className="flex-row mt-4 gap-4">
            <Text className="bg-card p-2 rounded-full text-primary font-body-medium drop-shadow-md">
              {selectedRecipe?.category}
            </Text>
            <Text className="bg-card p-2 rounded-full text-primary font-body-medium shadow-md">
              {Array.isArray(selectedRecipe?.region)
                ? selectedRecipe.region.join(", ")
                : selectedRecipe?.region}
            </Text>
          </View>
          <View className="flex-row mt-4 gap-4">
            <View className="flex-row gap-2 items-center">
              <Ionicons name="timer-outline" size={20} color="#873F30" />
              <Text className="text-text text-lg font-body-semibold">
                30 mins
              </Text>
            </View>

            <View className="flex-row items-center gap-2">
              <Ionicons name="restaurant-outline" size={20} color="#873F30" />

              <Text className="text-text text-lg font-body-semibold">
                4 servings
              </Text>
            </View>
          </View>
          <Text className="mt-4 text-text font-body-medium">
            {selectedRecipe?.description}
          </Text>
        </View>
        <View className="mt-4">
          <Text className="text-2xl font-heading-bold text-primary">
            Ingredients
          </Text>
          <View className="gap-4 mt-4">
            {selectedRecipe?.ingredients
              .slice(0, showAllIngredients ? undefined : 3)
              .map((ingredient) => (
                <View
                  key={ingredient.id}
                  className="flex-row items-center justify-between"
                >
                  <View className="flex-row items-center gap-3 flex-1">
                    <View className="w-5 h-5 rounded-md border-2 border-primary" />
                    <Text className="font-body text-text flex-1">
                      {ingredient.name}
                    </Text>
                  </View>

                  <Text className="font-body-medium text-secondary">
                    {ingredient.quantity}
                  </Text>
                </View>
              ))}
          </View>
          {(selectedRecipe?.ingredients.length ?? 0) > 3 && (
            <Pressable
              onPress={() => setShowAllIngredients(!showAllIngredients)}
              className="mt-6  flex-row justify-center items-center gap-1"
            >
              <Text className="font-body-semibold text-primary">
                {showAllIngredients ? "Show Less" : "Show More"}
              </Text>

              <Ionicons
                name={showAllIngredients ? "chevron-up" : "chevron-down"}
                size={18}
                color="#873F30"
              />
            </Pressable>
          )}
        </View>

        <View className="mt-4 pt-4 border-t border-secondary">
          <Text className="text-2xl font-heading-bold text-primary">
            Preparation
          </Text>
          <View className="gap-4 mt-4">
            {selectedRecipe?.Preparation.slice(
              0,
              showAllPreparation ? undefined : 3,
            ).map((Preparation) => (
              <View
                key={Preparation.id}
                className="flex-row items-center justify-between"
              >
                <View className="flex-row items-center gap-3 flex-1">
                  <View className="w-5 h-5 rounded-md border-2 border-primary" />
                  <Text className="font-body text-text flex-1">
                    {Preparation.name}
                  </Text>
                </View>
              </View>
            ))}
          </View>
          {(selectedRecipe?.Preparation.length ?? 0) > 3 && (
            <Pressable
              onPress={() => setShowAllPreparation(!showAllPreparation)}
              className="mt-6  flex-row justify-center items-center gap-1"
            >
              <Text className="font-body-semibold text-primary">
                {showAllPreparation ? "Show Less" : "Show More"}
              </Text>

              <Ionicons
                name={showAllPreparation ? "chevron-up" : "chevron-down"}
                size={18}
                color="#873F30"
              />
            </Pressable>
          )}
        </View>
        <View className="mt-4 pt-4 mb-20 border-t border-secondary">
          <Text className="text-2xl font-heading-bold text-primary">
            Comments
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Recipe;
