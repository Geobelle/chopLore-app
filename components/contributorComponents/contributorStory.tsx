import { Ionicons } from "@expo/vector-icons";
import { Image, Text, View } from "react-native";
import { quickLore } from "../../constants/staticData";

export const getRegionLabel = (region: string | string[] | undefined) => {
  if (!region) return "Nigerian Cuisine";

  if (Array.isArray(region)) {
    return region.length > 1 ? "Multiple Regions" : region.join(", ");
  }

  return region;
};

const ContributorStories = () => {
  return (
    <View className="mt-6">
      <View className="flex-row justify-between items-center mb-4">
        <Text className="text-2xl font-heading-bold text-primary">
          Amaka's Stories
        </Text>

        <Text className="text-muted font-body text-sm">
          {quickLore.length} stories
        </Text>
      </View>

      <View className="gap-4">
        {quickLore.map((story) => (
          <View
            key={story.id}
            className="flex-row bg-background rounded-2xl overflow-hidden"
          >
            {story.image && (
              <Image
                source={story.image}
                className="w-28 h-28"
                resizeMode="cover"
              />
            )}

            <View className="flex-1 p-3 justify-center">
              <Text
                className="text-primary font-heading-bold text-base"
                numberOfLines={2}
              >
                {story.title}
              </Text>

              <Text
                className="text-muted font-body text-xs mt-1"
                numberOfLines={2}
              >
                {story.description}
              </Text>

              <View className="flex-row items-center gap-1 mt-2">
                <Ionicons name="location-outline" size={13} color="#C77B50" />

                <Text className="text-secondary font-body text-xs">
                  {getRegionLabel(story.region)}
                </Text>

                <Text className="text-muted text-xs">
                  {" · "}
                  {story.time}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

export default ContributorStories;
