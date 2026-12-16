import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";
import regions from "../../../constants/regions";

const regionsDetials = [
  { name: "South South", id: "southSouth", image: regions.southSouth },
  { name: "South East", id: "southEast", image: regions.southEast },
  { name: "South West", id: "southWest", image: regions.southWest },
  { name: "North East", id: "northEast", image: regions.northEast },
  { name: "North West", id: "northWest", image: regions.northWest },
  { name: "North Central", id: "northCentral", image: regions.northCentral },
];

const RegionalCategory = () => {
  return (
    <View className="mt-8 mb-24">
      <View className="flex-row flex-wrap gap-4 justify-center">
        {regionsDetials.map((item) => {
          return (
            <Pressable
              key={item.id}
              onPress={() =>
                router.push({
                  pathname: "/(tabs)/recipes/regions/[id]",
                  params: { id: item.id, name: item.name, image: item.id },
                })
              }
              className=" rounded-3xl w-[48%] h-60  overflow-hidden relative"
            >
              <Image
                source={item.image}
                className="absolute rounded-3xl w-full h-full"
                resizeMode="cover"
              />
              <View className="p-4 absolute inset-0 bg-black/30 flex justify-end">
                <View className="flex-row items-center gap-4 ">
                  <Text className="font-heading-bold  text-card text-xl ">
                    {item.name}
                  </Text>
                  <Ionicons
                    name="arrow-forward-circle"
                    size={30}
                    color="#FDFCFB"
                  />
                </View>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
};

export default RegionalCategory;
