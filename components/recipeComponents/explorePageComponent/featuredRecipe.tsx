import { router } from "expo-router";
import { useState } from "react";
import {
  Image,
  Pressable,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { recipes } from "../../../constants/staticData";

const FeaturedRecipe = () => {
  const { width } = useWindowDimensions();

  const [featuredRecipe] = useState(
    () => [...recipes].sort(() => Math.random() - 0.5)[0],
  );

  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: "/(tabs)/recipes/recipe/[id]",
          params: { id: featuredRecipe.id },
        })
      }
      className="h-60 w-fit mt-5 rounded-3xl overflow-hidden relative"
    >
      {/* Recipe image */}
      <Image
        source={featuredRecipe?.image}
        className="absolute rounded-3xl w-full h-full"
        resizeMode="cover"
      />

      {/* Recipe details */}
      <View className="p-4 absolute inset-0 bg-black/50 flex justify-between">
        <View className="self-start bg-card rounded-full px-4 py-1 mb-2">
          <Text className="text-xl font-heading text-text">
            Featured Recipe
          </Text>
        </View>
        <View className="py-3 px-2 flex-row  justify-between">
          <Text className="text-2xl font-heading-bold text-background">
            {featuredRecipe.name}
          </Text>
          <Ionicons name="arrow-forward-circle" size={40} color="#FDFCFB" />
        </View>
      </View>
    </Pressable>
  );
};

export default FeaturedRecipe;
