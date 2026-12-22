import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  Image,
  Pressable,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import LikeAnimation from "../animatedComponents/likeAnimation";

const RecentStories = ({
  id,
  dishName,
  image,
  region,
  time,
  image1,
  image2,
}: QuickLore) => {
  const { width } = useWindowDimensions();
  const cardWidth = (width - 40) / 2;

  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: "/(tabs)/stories/story/[id]",
          params: { id: id },
        })
      }
      style={{ width: cardWidth }}
      className="bg-white rounded-3xl border border-border overflow-hidden"
    >
      {/* Recipe image */}
      <Image
        source={image ?? image1 ?? image2}
        style={{ width: "100%", height: 150 }}
        resizeMode="cover"
      />

      {/* Recipe details */}
      <View className="py-3 px-2  flex-row  justify-between">
        <View className="gap-1">
          <Text className="pl-1 font-heading-medium text-text text-base flex-1">
            {dishName}
          </Text>
          <View className="flex-row gap-1">
            <Ionicons name="location" size={20} color="#873F30" />
            <Text className="text-sm text-text font-body">{region}</Text>
          </View>
          <View className="flex-row gap-1">
            <Ionicons name="time-outline" size={20} color="#873F30" />
            <Text className="text-sm text-text font-body">{time}</Text>
          </View>
        </View>
        <LikeAnimation />
      </View>
    </Pressable>
  );
};

export default RecentStories;
