import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  Image,
  ImageSourcePropType,
  Pressable,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import LikeAnimation from "../animatedComponents/likeAnimation";
import SavedAnimation from "../animatedComponents/savedAnimation";

interface ReciepeDetails {
  id: string;
  name: string;
  category: string;
  image: ImageSourcePropType;
  region: string | string[];
}

const ReciepeCard = ({ id, name, category, image, region }: ReciepeDetails) => {
  const { width } = useWindowDimensions();
  const cardWidth = (width - 50) / 2;

  return (
    <Pressable
      key={id}
      onPress={() =>
        router.push({
          pathname: "/(tabs)/recipes/recipe/[id]",
          params: { id },
        })
      }
      style={{ width: cardWidth }}
      className="bg-white rounded-3xl border border-border overflow-hidden"
    >
      {/* Recipe image */}
      <Image
        source={image}
        style={{ width: "100%", height: 150 }}
        resizeMode="cover"
      />

      {/* Action icons */}
      {/* Action icons */}
      <View className="flex-row items-center justify-between px-3 pt-3">
        {/* Like and Comment */}
        <View className="flex-row items-center gap-2">
          <LikeAnimation />

          <Pressable>
            <Ionicons name="chatbubble-outline" size={22} color="#873F30" />
          </Pressable>
        </View>

        {/* Save */}
        <SavedAnimation />
      </View>

      {/* Recipe details */}
      <View className="py-3 px-3">
        <Text className="font-heading-medium text-text text-base">{name}</Text>

        <Text className="text-sm text-text font-body mt-1">
          {category} ·{" "}
          {Array.isArray(region)
            ? region.length > 2
              ? "Multiple Regions"
              : region.join(", ")
            : region}
        </Text>
      </View>
    </Pressable>
  );
};

export default ReciepeCard;
