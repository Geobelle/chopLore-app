import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { Image, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { regionsDetials } from "../../../../../constants/staticData";

const Region = () => {
  const { id, name } = useLocalSearchParams<{
    id: string;
    name: string;
  }>();

  const selectedRegion = regionsDetials.find((item) => item.id === id);

  return (
    <SafeAreaView className="flex-1 p-5 bg-background">
      <ScrollView showsVerticalScrollIndicator={false}>
        <Ionicons
          name="arrow-back"
          size={30}
          color="#873F30"
          onPress={() => router.back()}
        />

        <View className="rounded-3xl h-60 overflow-hidden relative">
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
              <Text className="text-card font-body-medium ">
                {selectedRegion?.description}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Region;
