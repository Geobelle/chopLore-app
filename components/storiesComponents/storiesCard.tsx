import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  Image,
  ImageSourcePropType,
  Pressable,
  Text,
  View,
} from "react-native";
import SavedAnimation from "../animatedComponents/savedAnimation";

type StoryDetails = {
  id: string;
  dishName: string;
  region: string | string[];
  ethnicGroup: string;
  title: string;
  description: string;
  facts: string[];
  culturalSignificance: string;
  didYouKnow: string;
  image?: ImageSourcePropType;
  image1?: ImageSourcePropType;
  image2?: ImageSourcePropType;
  time: string;
};

const StoriesCard = ({
  id,
  title,
  description,
  image,
  image1,
  image2,
  time,
}: StoryDetails) => {
  return (
    <Pressable
      key={id}
      onPress={() =>
        router.push({
          pathname: "/(tabs)/stories/story/[id]",
          params: { id },
        })
      }
      className="bg-card flex-row rounded-3xl border border-border mt-5 overflow-hidden"
    >
      {/* Recipe image */}
      <Image
        source={image ?? image1 ?? image2}
        style={{ width: "30%", height: "100%" }}
        resizeMode="cover"
      />

      {/* Recipe details */}
      <View className="py-3 px-3 flex-1">
        {/* Title and Save Animation */}
        <View className="flex-row justify-between items-start">
          <Text className="font-heading-medium capitalize text-text text-lg w-4/5">
            {title}
          </Text>

          <SavedAnimation />
        </View>

        {/* Description */}
        <Text className="text-sm text-text font-body mt-2">{description}</Text>

        {/* Reading Time */}
        <View className="flex-row items-center gap-2 mt-3">
          <Ionicons name="book-outline" size={20} color="#C77B50" />

          <Text className="text-sm text-secondary font-body-semibold">
            {time}
          </Text>
        </View>
      </View>
    </Pressable>
  );
};

export default StoriesCard;
