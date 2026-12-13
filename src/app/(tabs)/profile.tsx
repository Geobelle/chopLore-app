import clayPot from "@/assets/images/clayPot.png";
import profile from "@/assets/images/profile.jpg";
import { Ionicons } from "@expo/vector-icons";
import { Image, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { quickLore, recipes } from "../../../constants/staticData";

const profilePage = () => {
  return (
    <SafeAreaView className="flex-1 p-5 bg-background">
      <Text className="text-4xl font-heading-bold text-primary">Profile</Text>
      <View className=" flex-row mt-6 gap-4 items-center">
        <Image
          source={profile}
          style={{ width: 60, height: 60 }}
          resizeMode="contain"
          className="rounded-full"
        />
        <View>
          <Text className="text-primary font-body-medium text-xl">Gee</Text>
          <Text className="text-text font-body">gina@yahoo.com</Text>
        </View>
      </View>
      <View className="flex flex-row justify-between mt-8  ">
        <View className="gap-2 w-1/3">
          <Text className="text-center text-primary font-body-semibold text-xl">
            {recipes.length}
          </Text>
          <Text className="text-center text-secondary font-body">
            Recipes Saved
          </Text>
        </View>
        <View className="border-primary border-x px-6 gap-2 w-1/3">
          <Text className="text-center text-primary font-body-semibold text-xl">
            {quickLore.length}
          </Text>
          <Text className="text-center text-secondary font-body">
            Stories saved
          </Text>
        </View>
        <View className="gap-2 w-1/3 ">
          <Text className="text-center text-primary font-body-semibold text-xl">
            12
          </Text>
          <Text className="text-center text-secondary font-body">Comments</Text>
        </View>
      </View>
      <View className="mt-6">
        <Pressable
          accessibilityRole="button"
          className="my-2  flex-row justify-between items-center p-4 gap-3 border-b border-border "
        >
          <View className="flex-row items-center gap-3">
            <Ionicons name="bookmark-outline" size={20} color="#873F30" />

            <Text className="font-body text-primary">My Saved Recipe</Text>
          </View>
          <Ionicons name="chevron-forward-outline" size={20} color="#873F30" />
        </Pressable>

        <Pressable
          accessibilityRole="button"
          className="my-2  flex-row justify-between items-center p-4 gap-3 border-b border-border "
        >
          <View className="flex-row items-center gap-3">
            <Ionicons name="library-outline" size={20} color="#873F30" />

            <Text className="font-body text-primary">My Saved Stories</Text>
          </View>
          <Ionicons name="chevron-forward-outline" size={20} color="#873F30" />
        </Pressable>

        <Pressable
          accessibilityRole="button"
          className="my-2  flex-row justify-between items-center p-4 gap-3 border-b border-border "
        >
          <View className="flex-row items-center gap-3">
            <Ionicons name="chatbubbles-outline" size={20} color="#873F30" />

            <Text className="font-body text-primary">My Comments</Text>
          </View>
          <Ionicons name="chevron-forward-outline" size={20} color="#873F30" />
        </Pressable>

        <Pressable
          accessibilityRole="button"
          className="my-2  flex-row justify-between items-center p-4 gap-3 border-b border-border "
        >
          <View className="flex-row items-center gap-3">
            <Ionicons name="settings-outline" size={20} color="#873F30" />

            <Text className="font-body text-primary">Settings</Text>
          </View>
          <Ionicons name="chevron-forward-outline" size={20} color="#873F30" />
        </Pressable>

        <Pressable
          accessibilityRole="button"
          className="my-2  flex-row justify-between items-center p-4 gap-3 border-b border-border "
        >
          <View className="flex-row items-center gap-3">
            <Ionicons
              name="information-circle-outline"
              size={20}
              color="#873F30"
            />

            <Text className="font-body text-primary">Help & Support</Text>
          </View>
          <Ionicons name="chevron-forward-outline" size={20} color="#873F30" />
        </Pressable>
      </View>

      <View className="bg-card rounded-3xl justify-between items-center shadow-xs p-4 flex-row mt-10">
        <Image
          source={clayPot}
          style={{ width: 100, height: 100 }}
          resizeMode="cover"
        />

        <View className="w-3/5">
          <Text className="text-xl font-heading-bold text-primary">
            Contribute to ChopLore
          </Text>
          <Text className=" font-body text-text ">
            Contribute a recipe or story from your region
          </Text>
        </View>
        <Ionicons name="arrow-forward-circle" size={40} color="#873F30" />
      </View>
    </SafeAreaView>
  );
};

export default profilePage;
