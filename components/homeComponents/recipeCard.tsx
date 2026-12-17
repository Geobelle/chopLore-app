import {
  Image,
  Pressable,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import LikeAnimation from "../animatedComponents/likeAnimation";

import { router } from "expo-router";
import { ImageSourcePropType } from "react-native";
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
          params: { id: id },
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

      {/* Recipe details */}
      <View className="py-3 px-2 justify-between flex-row">
        <View className="w-2/3">
          <Text className="font-heading-medium  text-text text-base flex-1">
            {name}
          </Text>
          <View>
            <Text className="text-sm  text-text font-body">
              {category} . {region.length > 2 ? "Multiple Regions" : region[0]}
            </Text>
          </View>
        </View>
        <LikeAnimation />
        <SavedAnimation />
      </View>
    </Pressable>
  );
};

export default ReciepeCard;
