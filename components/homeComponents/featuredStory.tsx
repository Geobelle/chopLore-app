import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Image, Text, View } from "react-native";
import { quickLore } from "../../constants/staticData";

const FeaturedStory = () => {
  const [featuredStory] = useState(
    () => [...quickLore].sort(() => Math.random() - 0.5)[0],
  );

  return (
    <View className="h-60 w-full mt-5 rounded-3xl overflow-hidden relative">
      <Image
        source={
          featuredStory?.image1 ?? featuredStory?.image ?? featuredStory?.image2
        }
        resizeMode="cover"
        className="absolute rounded-3xl w-full h-full"
      />

      <View className="p-4 absolute inset-0 bg-black/30 flex justify-between">
        <View className="self-start bg-card rounded-full px-4 py-1 mb-2">
          <Text className="text-xl font-heading text-text">Featured Story</Text>
        </View>

        <View className="flex-row items-center justify-between">
          <View className="flex-1">
            <Text className="text-lg font-heading-medium text-background mb-2">
              {featuredStory?.title}
            </Text>

            <Text className="text-base font-body text-white">
              {featuredStory?.description}
            </Text>
          </View>

          <Ionicons name="arrow-forward-circle" size={40} color="#FDFCFB" />
        </View>
      </View>
    </View>
  );
};

export default FeaturedStory;
