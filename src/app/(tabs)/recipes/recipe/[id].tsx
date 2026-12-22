import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { recipes } from "../../../../../constants/staticData";

const contributor = {
  name: "Amaka Ibala",
  role: "Food Storyteller",
  image: require("../../../../../assets/images/contributor.jpg"),
};

const Recipe = () => {
  const { id } = useLocalSearchParams<{
    id: string;
  }>();
  const [showAllIngredients, setShowAllIngredients] = useState(false);
  const [showAllPreparation, setShowAllPreparation] = useState(false);
  const selectedRecipe = recipes.find((item) => item.id === id);
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1"
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
    >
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
                    <Ionicons
                      name="bookmark-outline"
                      size={24}
                      color="#873F30"
                    />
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
            <View className="flex-row mt-4 gap-2 items-start">
              <Text className="bg-card px-3 py-2 rounded-full capitalize text-primary font-body-medium whitespace-nowrap shadow-md">
                {selectedRecipe?.category}
              </Text>

              <Text className="bg-card px-3 py-2 max-w-[70%] rounded-2xl text-primary font-body-medium shadow-md self-start">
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
          {/* Contributor */}
          <Pressable
            onPress={() => router.push("/contributor/2")}
            className="mt-6 p-4 rounded-2xl bg-card"
          >
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-sm font-body-semibold text-secondary">
                RECIPE CONTRIBUTOR
              </Text>

              <Ionicons name="ribbon-outline" size={20} color="#C77B50" />
            </View>

            <View className="flex-row items-center gap-3">
              <Image
                source={contributor.image}
                className="w-14 h-14 rounded-full"
                resizeMode="cover"
              />

              <View className="flex-1">
                <Text className="text-lg font-heading-bold text-primary">
                  {contributor.name}
                </Text>

                <Text className="text-sm font-body-medium text-muted">
                  {contributor.role}
                </Text>
              </View>

              <Ionicons name="chevron-forward" size={20} color="#C77B50" />
            </View>
          </Pressable>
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
          <View className="mt-4 pt-4 mb-10 border-t border-secondary">
            {/* Comments heading */}
            <View className="flex-row items-center justify-between">
              <Text className="text-2xl font-heading-bold text-primary">
                Comments (128)
              </Text>

              <Pressable className="flex-row items-center gap-1">
                <Text className="text-sm font-body-medium text-secondary">
                  See all
                </Text>
                <Ionicons name="chevron-forward" size={16} color="#C77B50" />
              </Pressable>
            </View>

            {/* Add comment */}
            <View className="flex-row items-center gap-2 mt-4">
              {/* Profile icon */}
              <Ionicons name="person-circle" size={42} color="#873F30" />

              {/* Comment input */}

              <TextInput
                placeholder="Add comment..."
                placeholderTextColor="#806F64"
                className="flex-1 py-4 text-text, px-4 rounded-full border border-border bg-card font-body"
              />

              {/* Send button */}

              <Pressable className="ml-2">
                <Ionicons name="send" size={24} color="#873F30" />
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

export default Recipe;
