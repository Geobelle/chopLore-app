import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import LikeAnimation from "../../../../../components/animatedComponents/likeAnimation";
import SavedAnimation from "../../../../../components/animatedComponents/savedAnimation";
import { recipes } from "../../../../../constants/staticData";

const Categories = () => {
  const { id, name } = useLocalSearchParams<{
    id: string;
    name: string;
  }>();

  const filteredRecipes = recipes.filter(
    (item) =>
      item.category.toLowerCase() === id.toLowerCase() ||
      item.mealType.toLowerCase() === id.toLowerCase(),
  );

  return (
    <SafeAreaView className="flex-1 p-5 bg-background">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="flex-row gap-4 items-center">
          <Pressable onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={30} color="#873F30" />
          </Pressable>

          <Text className="text-4xl font-heading-bold text-primary">
            {name}
          </Text>
        </View>

        <View className="flex-row flex-wrap gap-8 justify-center">
          {filteredRecipes.map((item) => (
            <Pressable
              key={item.id}
              className="bg-card rounded-3xl mt-4 w-[45%] border border-border overflow-hidden"
            >
              <Image
                source={item.image}
                style={{ width: "100%", height: 100 }}
                resizeMode="cover"
              />

              <View className="py-3 px-2 justify-between flex-row">
                <View className="w-2/3">
                  <Text className="font-heading-medium  text-text text-base flex-1">
                    {item.name}
                  </Text>
                  <View>
                    <Text className="text-sm  text-text font-body">
                      {item.category}
                    </Text>
                    <Text className="text-sm  text-text font-body">
                      {item.region.length > 2
                        ? "Multiple Regions"
                        : item.region[0]}
                    </Text>
                  </View>
                </View>
                <LikeAnimation />
                <SavedAnimation />
              </View>
            </Pressable>
          ))}
        </View>

        {filteredRecipes.length === 0 && (
          <Text className="text-muted text-center mt-10">
            No recipes available in this category yet.
          </Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Categories;
