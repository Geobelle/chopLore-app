import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";

import { contributor, quickLore, recipes } from "../../constants/staticData";

export const allRegions = [
  ...recipes.flatMap((item) =>
    Array.isArray(item.region) ? item.region : [item.region],
  ),
  ...quickLore.flatMap((item) =>
    Array.isArray(item.region) ? item.region : [item.region],
  ),
];

export const regionCount = new Set(allRegions.filter(Boolean)).size;

const ContributorHeader = () => {
  return (
    <View className="bg-bg px-5 pt-4 pb-6 rounded-xl">
      {/* Navigation */}
      <View className="flex-row justify-between items-center mb-6">
        <Pressable
          onPress={() => router.back()}
          className="w-10 h-10 rounded-full bg-background items-center justify-center"
        >
          <Ionicons name="arrow-back" size={22} color="#873F30" />
        </Pressable>

        <Ionicons name="share-social-outline" size={24} color="#873F30" />
      </View>

      {/* Contributor Profile */}
      <View className="flex-row items-center gap-4">
        <Image
          source={contributor.image}
          className="w-28 h-28 rounded-full"
          resizeMode="cover"
        />

        <View className="flex-1">
          <Text className="text-2xl font-heading-bold text-primary">
            {contributor.name}
          </Text>

          <Text className="text-secondary font-body-medium mt-1">
            {contributor.role}
          </Text>

          <Text className="text-text font-body text-sm mt-2 leading-5">
            {contributor.bio}
          </Text>
        </View>
      </View>

      {/* Contributor Statistics */}
      <View className="flex-row mt-7">
        <View className="flex-1 items-center">
          <Text className="text-3xl font-heading-bold text-primary">
            {recipes.length}
          </Text>
          <Text className="text-text font-body-medium">Recipes</Text>
        </View>

        <View className="w-px bg-secondary/40" />

        <View className="flex-1 items-center">
          <Text className="text-3xl font-heading-bold text-primary">
            {quickLore.length}
          </Text>
          <Text className="text-text font-body-medium">Stories</Text>
        </View>

        <View className="w-px bg-secondary/40" />

        <View className="flex-1 items-center">
          <Text className="text-3xl font-heading-bold text-primary">
            {regionCount}
          </Text>
          <Text className="text-text font-body-medium">Regions</Text>
        </View>
      </View>
    </View>
  );
};

export default ContributorHeader;
