import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView className="flex-1 px-6">
        <View className="py-10">
          <Text className="font-heading-bold text-3xl leading-9">ChopLore</Text>

          <Text className="mt-2 font-body text-base text-text">
            Discover recipes, explore flavours and celebrate food.
          </Text>
        </View>

        <View className="rounded-2xl bg-card p-5">
          <Text className="font-heading-regular text-xl text-primary">
            Outfit Regular
          </Text>
          <Text className="font-heading-medium text-xl text-primary">
            Outfit Medium
          </Text>
          <Text className="font-heading text-xl text-primary">
            Outfit SemiBold
          </Text>
          <Text className="font-heading-bold text-xl text-primary">
            Outfit Bold
          </Text>

          <View className="my-4 h-px bg-border" />

          <Text className="font-body text-base text-text">DM Sans Regular</Text>
          <Text className="font-body-medium text-base text-text">
            DM Sans Medium
          </Text>
          <Text className="font-body-semibold text-base text-text">
            DM Sans SemiBold
          </Text>
          <Text className="font-body-bold text-base text-text">
            DM Sans Bold
          </Text>
        </View>

        <View className="mt-5 flex-row gap-3">
          <View className="h-12 flex-1 rounded-xl bg-primary" />
          <View className="h-12 flex-1 rounded-xl bg-secondary" />
          <View className="h-12 flex-1 rounded-xl bg-mustard" />
          <View className="h-12 flex-1 rounded-xl bg-olive" />
        </View>

        <Text className="mt-3 font-body text-sm text-muted">
          ChopLore colour palette
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
