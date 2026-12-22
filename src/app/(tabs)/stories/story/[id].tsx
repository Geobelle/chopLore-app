import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { contributor, quickLore } from "../../../../../constants/staticData";

// Temporary hard-coded contributor

const StoryDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [isSaved, setIsSaved] = useState(false);

  const selectedStory = quickLore.find((item) => item.id === id);

  if (!selectedStory) {
    return (
      <SafeAreaView className="flex-1 p-5 bg-background justify-center items-center">
        <Text className="font-body text-text">Story not found.</Text>

        <Pressable onPress={() => router.back()} className="mt-4">
          <Text className="text-primary font-body-semibold">Go Back</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const regionLabel = Array.isArray(selectedStory.region)
    ? selectedStory.region.length > 1
      ? "Multiple Regions"
      : selectedStory.region.join(", ")
    : selectedStory.region;

  return (
    <SafeAreaView className="flex-1 p-5 bg-background">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View className="h-[240px] relative overflow-hidden rounded-3xl">
          {selectedStory.image && (
            <Image
              source={selectedStory.image}
              className="absolute w-full h-full"
              resizeMode="cover"
            />
          )}

          {/* Image Overlay */}
          <View className="absolute inset-0 bg-black/45" />

          <View className="flex-1 p-5 justify-between">
            {/* Navigation */}
            <View className="flex-row justify-between items-center">
              <Pressable
                onPress={() => router.back()}
                className="bg-background w-10 h-10 rounded-full items-center justify-center"
              >
                <Ionicons name="arrow-back" size={22} color="#873F30" />
              </Pressable>

              <View className="flex-row gap-3">
                {/* Bookmark */}
                <Pressable
                  onPress={() => setIsSaved(!isSaved)}
                  className="bg-background w-10 h-10 rounded-full items-center justify-center"
                >
                  <Ionicons
                    name={isSaved ? "bookmark" : "bookmark-outline"}
                    size={22}
                    color="#873F30"
                  />
                </Pressable>

                {/* Share */}
                <Pressable className="bg-background w-10 h-10 rounded-full items-center justify-center">
                  <Ionicons name="share-outline" size={22} color="#873F30" />
                </Pressable>
              </View>
            </View>

            {/* Story Heading */}
            <View>
              <View className="bg-card self-start px-3 py-2 rounded-full flex-row items-center gap-2 mb-3">
                <Ionicons name="book-outline" size={15} color="#873F30" />

                <Text className="text-primary font-body-semibold text-xs">
                  Food Stories
                </Text>
              </View>

              <Text className="text-white text-3xl font-heading-bold">
                {selectedStory.title}
              </Text>

              <Text className="text-white font-body mt-2 leading-5">
                {selectedStory.description}
              </Text>
            </View>
          </View>
        </View>

        {/* Story Information */}
        <View className="flex-row items-center gap-6 my-5">
          <View className="flex-row items-center gap-2 flex-1">
            <Ionicons name="location-outline" size={20} color="#873F30" />

            <Text className="text-primary font-body-medium text-sm flex-1">
              {regionLabel}
            </Text>
          </View>

          <View className="flex-row items-center gap-2">
            <Ionicons name="time-outline" size={20} color="#873F30" />

            <Text className="text-primary font-body-medium text-sm">
              {selectedStory.time}
            </Text>
          </View>
        </View>

        {/* Story Contributor */}
        <Pressable
          onPress={() => router.push("/contributor/2")}
          className="mt-2 mb-6 p-4 rounded-2xl bg-card"
        >
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-sm font-body-semibold text-secondary">
              STORY CONTRIBUTOR
            </Text>

            <Ionicons name="ribbon-outline" size={20} color="#C77B50" />
          </View>

          <View className="flex-row items-center gap-3">
            <Image
              source={contributor.image}
              className="w-14 h-14 rounded-full"
              resizeMode="cover"
            />

            <View className="flex-1">
              <Text className="text-lg font-heading-bold text-primary">
                {contributor.name}
              </Text>

              <Text className="text-sm font-body-medium text-muted">
                {contributor.role}
              </Text>
            </View>

            <Ionicons name="chevron-forward" size={20} color="#C77B50" />
          </View>
        </Pressable>

        {/* Main Story */}
        <View className="">
          <Text className="text-2xl font-heading-bold text-primary">
            The Beginning
          </Text>

          <Text className="text-text font-body leading-6 mt-3">
            {selectedStory.description}
          </Text>

          {/* Cultural Significance */}
          {selectedStory.culturalSignificance && (
            <View className="mt-6">
              <Text className="text-2xl font-heading-bold text-primary">
                Cultural Significance
              </Text>

              <Text className="text-text font-body leading-6 mt-3">
                {selectedStory.culturalSignificance}
              </Text>
            </View>
          )}

          {/* Did You Know */}
          {selectedStory.didYouKnow && (
            <View className="bg-card rounded-2xl p-5 mt-6">
              <View className="flex-row items-center gap-2 mb-3">
                <Ionicons name="bulb-outline" size={22} color="#873F30" />

                <Text className="text-primary font-heading-bold text-lg">
                  Did You Know?
                </Text>
              </View>

              <Text className="text-text font-body leading-6">
                {selectedStory.didYouKnow}
              </Text>
            </View>
          )}

          {/* Interesting Facts */}
          {selectedStory.facts?.length > 0 && (
            <View className="mt-6 mb-10">
              <Text className="text-2xl font-heading-bold text-primary">
                Interesting Facts
              </Text>

              <View className="gap-4 mt-4">
                {selectedStory.facts.map((fact, index) => (
                  <View key={index} className="flex-row items-start gap-3">
                    <View className="w-7 h-7 rounded-full bg-card items-center justify-center">
                      <Text className="text-primary font-body-semibold">
                        {index + 1}
                      </Text>
                    </View>

                    <Text className="flex-1 text-text font-body leading-6">
                      {fact}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          )}
        </View>

        <View className="flex-row items-center justify-between">
          <Text className="text-2xl font-heading-bold text-primary">
            Comments (128)
          </Text>

          <Pressable className="flex-row items-center gap-1">
            <Text className="text-sm font-body-medium text-secondary">
              See all
            </Text>
            <Ionicons name="chevron-forward" size={16} color="#C77B50" />
          </Pressable>
        </View>

        {/* Add comment */}
        <View className="flex-row items-center gap-2 mt-4 mb-10">
          {/* Profile icon */}
          <Ionicons name="person-circle" size={42} color="#873F30" />

          {/* Comment input */}

          <TextInput
            placeholder="Add comment..."
            placeholderTextColor="#806F64"
            className="flex-1 py-4 text-text, px-4 rounded-full border border-border bg-card font-body"
          />

          {/* Send button */}

          <Pressable className="ml-2">
            <Ionicons name="send" size={24} color="#873F30" />
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default StoryDetails;
