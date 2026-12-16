import { router } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";
import icons from "../../../constants/icons";

const category = [
  { name: "Soups", id: "soups", image: icons.soup },
  { name: "Rice Dishes", id: "rice dishes", image: icons.rice },
  { name: "Swallows", id: "swallows", image: icons.swallow },
  { name: "Stews", id: "stews & sauces", image: icons.stews },
];

const QuickCartegories = () => {
  return (
    <View className="mt-5">
      <Text className="font-heading-bold text-xl text-text mb-4">
        Quick Cartegories
      </Text>
      <View className="flex-row gap-2 justify-center">
        {category.map((item) => (
          <Pressable
            key={item.id}
            onPress={() =>
              router.push({
                pathname: "/(tabs)/recipes/categories/[id]",
                params: { id: item.id, name: item.name },
              })
            }
            className="w-[23%] items-center gap-2 rounded-xl bg-card px-2 py-3"
          >
            <Image
              source={item.image}
              style={{ width: 40, height: 40 }}
              resizeMode="contain"
            />
            <Text className="font-body-semibold text-text">{item.name}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
};

export default QuickCartegories;
