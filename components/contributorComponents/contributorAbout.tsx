import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";
import { contributor } from "../../constants/staticData";

const ContributorAbout = () => {
  const details = [
    {
      icon: "location",
      title: "Regions",
      value: "South West, South East, South South",
    },
    {
      icon: "restaurant",
      title: "Specialties",
      value: contributor.specialties,
    },
    {
      icon: "leaf",
      title: "Interests",
      value: contributor.interests,
    },
  ] as const;

  return (
    <View className="mt-6">
      <Text className="text-2xl font-heading-bold text-primary">
        About Amaka
      </Text>

      <Text className="text-text font-body leading-6 mt-3">
        {contributor.about}
      </Text>

      {/* Contributor Details */}
      <View className="mt-6">
        {details.map((detail, index) => (
          <View
            key={detail.title}
            className={`flex-row items-center gap-4 py-3 ${
              index !== details.length - 1 ? "border-b border-border" : ""
            }`}
          >
            <View className="w-12 h-12 rounded-full bg-card items-center justify-center">
              <Ionicons name={detail.icon} size={23} color="#873F30" />
            </View>

            <View className="flex-1">
              <Text className="font-heading-bold text-primary text-base">
                {detail.title}
              </Text>

              <Text className="font-body text-text mt-1">{detail.value}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Contributor Quote */}
      <View className="bg-card rounded-2xl p-5 mt-6 flex-row items-center gap-4">
        <Ionicons name="restaurant" size={48} color="#C77B50" />

        <View className="flex-1">
          <Ionicons name="chatbox-ellipses" size={20} color="#C77B50" />

          <Text className="text-primary font-body-medium italic leading-6 mt-1">
            {contributor.quote}
          </Text>
        </View>
      </View>
    </View>
  );
};
export default ContributorAbout;
