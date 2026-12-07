import {
  Image,
  Pressable,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import LikeAnimation from "../animatedComponents/likeAnimation";

import { ImageSourcePropType } from "react-native";

interface ReciepeDetails {
  id: string;
  name: string;
  category: string;
  image: ImageSourcePropType;
  region: string;
}

const ReciepeCard = ({ id, name, category, image, region }: ReciepeDetails) => {
  const { width } = useWindowDimensions();
  const cardWidth = (width - 50) / 2;

  return (
    <Pressable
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
      <View className="py-3 px-2 flex-row  justify-between">
        <View>
          <Text className="font-heading-medium text-text text-base flex-1">
            {name}
          </Text>
          <View>
            <Text className="text-sm text-text font-body">
              {category} . {region}
            </Text>
          </View>
        </View>
        <LikeAnimation />
      </View>
    </Pressable>
  );
};

export default ReciepeCard;
