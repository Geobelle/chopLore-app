import { Ionicons } from "@expo/vector-icons";
import { Image, Pressable, Text, View } from "react-native";
import { quickLore } from "../../constants/staticData";
import SavedAnimation from "../animatedComponents/savedAnimation";

// type StoryDetails = {
//   id: string;
//   dishName: string;
//   region: string | string[];
//   ethnicGroup: string;
//   title: string;
//   description: string;
//   facts: string[];
//   culturalSignificance: string;
//   didYouKnow: string;
//   image?: ImageSourcePropType;
//   image1?: ImageSourcePropType;
//   image2?: ImageSourcePropType;
//   time: string;
// };

const SavedStoriesCard = () => {
  return (
    <>
      {quickLore.map((item) => (
        <Pressable
          key={item.id}
          className="bg-card flex-row rounded-3xl border border-border mt-5 overflow-hidden"
        >
          {/* Recipe image */}
          <Image
            source={item.image ?? item.image1 ?? item.image2}
            style={{ width: "30%", height: "100%" }}
            resizeMode="cover"
          />

          {/* Recipe details */}
          <View className="py-3 px-3 flex-1">
            {/* Title and Save Animation */}
            <View className="flex-row justify-between items-start">
              <Text className="font-heading-medium capitalize text-text text-lg w-4/5">
                {item.title}
              </Text>

              <SavedAnimation />
            </View>

            {/* Description */}
            <Text className="text-sm text-text font-body mt-2">
              {item.description}
            </Text>

            {/* Reading Time */}
            <View className="flex-row items-center gap-2 mt-3">
              <Ionicons name="book-outline" size={20} color="#C77B50" />

              <Text className="text-sm text-secondary font-body-semibold">
                {item.time}
              </Text>
            </View>
          </View>
        </Pressable>
      ))}
    </>
  );
};

export default SavedStoriesCard;
