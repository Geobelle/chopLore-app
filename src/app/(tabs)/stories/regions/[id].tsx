import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { FlatList, Image, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import StoriesCard from "../../../../../components/storiesComponents/storiesCard";
import { quickLore, regionsDetials } from "../../../../../constants/staticData";

const StoryRegion = () => {
  const { id, name } = useLocalSearchParams<{
    id: string;
    name: string;
  }>();

  const selectedRegion = regionsDetials.find((item) => item.id === id);

  const [lore] = useState(() =>
    [...quickLore].filter((quickLore) =>
      Array.isArray(quickLore.region)
        ? quickLore.region.includes(selectedRegion?.name ?? "")
        : quickLore.region === selectedRegion?.name,
    ),
  );

  return (
    <SafeAreaView className="flex-1 p-5 bg-background">
      <FlatList
        data={lore}
        renderItem={({ item }) => <StoriesCard {...item} />}
        keyExtractor={(item) => item.id}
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
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default StoryRegion;
