import { router } from "expo-router";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import regions from "../../constants/regions";

const regionsDetials = [
  { name: "South South", id: "southSouth", image: regions.southSouth },
  { name: "South East", id: "southEast", image: regions.southEast },
  { name: "South West", id: "southWest", image: regions.southWest },
  { name: "North East", id: "northEast", image: regions.northEast },
  { name: "North West", id: "northWest", image: regions.northWest },
  { name: "North Central", id: "northCentral", image: regions.northCentral },
];

const RegionalStoriesCategory = () => {
  return (
    <View className="mt-8">
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 12, paddingHorizontal: 4 }}
      >
        {regionsDetials.map((item) => (
          <Pressable
            key={item.id}
            className="rounded-3xl w-32 h-36 overflow-hidden relative"
            onPress={() =>
              router.push({
                pathname: "/(tabs)/stories/regions/[id]",
                params: { id: item.id, name: item.name, image: item.id },
              })
            }
          >
            <Image
              source={item.image}
              className="absolute w-full h-full"
              resizeMode="cover"
            />

            <View className="p-4 absolute inset-0 bg-black/40 justify-end">
              <Text className="font-heading-bold text-card text-xl">
                {item.name}
              </Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
};

export default RegionalStoriesCategory;
