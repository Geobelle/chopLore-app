import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";
import { quickLore } from "../../constants/staticData";
import SavedAnimation from "../animatedComponents/savedAnimation";

const SavedStoriesCard = () => {
  return (
    <>
      {quickLore.map((item) => (
        <Pressable
          key={item.id}
          onPress={() =>
            router.push({
              pathname: "/(tabs)/stories/story/[id]",
              params: { id: item.id },
            })
          }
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
