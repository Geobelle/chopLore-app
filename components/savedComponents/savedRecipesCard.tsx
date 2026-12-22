import { router } from "expo-router";
import {
  Image,
  Pressable,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { recipes } from "../../constants/staticData";
import LikeAnimation from "../animatedComponents/likeAnimation";
import SavedAnimation from "../animatedComponents/savedAnimation";

const SavedRecipesCard = () => {
  const { width } = useWindowDimensions();
  const cardWidth = (width - 50) / 2;

  return (
    <View className="flex-row flex-wrap justify-between gap-y-4">
      {recipes
        .filter((item) => item.saved === true)
        .map((item) => (
          <Pressable
            key={item.id}
            onPress={() =>
              router.push({
                pathname: "/(tabs)/recipes/recipe/[id]",
                params: { id: item.id },
              })
            }
            style={{ width: cardWidth }}
            className="bg-white rounded-3xl border border-border overflow-hidden"
          >
            {/* Recipe image */}
            <Image
              source={item.image}
              style={{ width: "100%", height: 150 }}
              resizeMode="cover"
            />

            {/* Recipe details */}
            <View className="py-3 px-2 justify-between flex-row">
              <View className="w-2/3">
                <Text className="font-heading-medium text-text text-base">
                  {item.name}
                </Text>

                <Text className="text-sm text-text font-body">
                  {item.category} ·{" "}
                  {Array.isArray(item.region)
                    ? item.region.length > 2
                      ? "Multiple Regions"
                      : item.region.join(", ")
                    : item.region}
                </Text>
              </View>

              <LikeAnimation />
              <SavedAnimation />
            </View>
          </Pressable>
        ))}
    </View>
  );
};

export default SavedRecipesCard;
