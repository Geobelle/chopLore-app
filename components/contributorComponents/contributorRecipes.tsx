import { Ionicons } from "@expo/vector-icons";
import { Image, Text, View } from "react-native";

import { recipes } from "../../constants/staticData";

export const getRegionLabel = (region: string | string[] | undefined) => {
  if (!region) return "Nigerian Cuisine";

  if (Array.isArray(region)) {
    return region.length > 1 ? "Multiple Regions" : region.join(", ");
  }

  return region;
};

const ContributorRecipes = () => {
  return (
    <View className="mt-6">
      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-2xl font-heading-bold text-primary">
          Amaka's Recipes
        </Text>

        <Text className="text-muted font-body text-sm">
          {recipes.length} recipes
        </Text>
      </View>

      <View className="flex-row flex-wrap justify-between gap-y-4">
        {recipes.map((recipe) => (
          <View
            key={recipe.id}
            className="w-[48%] bg-card rounded-2xl overflow-hidden"
          >
            <Image
              source={recipe.image}
              className="w-full h-32"
              resizeMode="cover"
            />

            <View className="p-3">
              <Text
                className="text-primary font-heading-bold text-base"
                numberOfLines={1}
              >
                {recipe.name}
              </Text>

              <Text
                className="text-muted font-body text-xs mt-1"
                numberOfLines={1}
              >
                {recipe.category}
              </Text>

              <View className="flex-row items-center gap-1 mt-2">
                <Ionicons name="location-outline" size={13} color="#C77B50" />

                <Text
                  className="text-secondary font-body text-xs flex-1"
                  numberOfLines={1}
                >
                  {getRegionLabel(recipe.region)}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

export default ContributorRecipes;
