import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Image,
  Keyboard,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { contributor, quickLore } from "../../../../../constants/staticData";

// Static comments for demonstration
const initialComments = [
  {
    id: "1",
    name: "Chioma",
    date: "2 hours ago",
    comment:
      "I grew up eating this! It brings back so many childhood memories.",
    likes: 24,
  },
  {
    id: "2",
    name: "Tunde",
    date: "5 hours ago",
    comment: "I never knew there was so much history behind this dish.",
    likes: 18,
  },
  {
    id: "3",
    name: "Amara",
    date: "Yesterday",
    comment: "My grandmother used to tell us stories about this dish.",
    likes: 12,
  },
  {
    id: "4",
    name: "David",
    date: "Yesterday",
    comment: "This is why preserving our food culture is so important.",
    likes: 9,
  },
  {
    id: "5",
    name: "Ada",
    date: "2 days ago",
    comment: "I love learning about the origins of Nigerian food.",
    likes: 15,
  },
  {
    id: "6",
    name: "Emeka",
    date: "2 days ago",
    comment: "Food really connects generations together.",
    likes: 7,
  },
  {
    id: "7",
    name: "Sarah",
    date: "3 days ago",
    comment: "This was such an interesting read!",
    likes: 11,
  },
  {
    id: "8",
    name: "Kelechi",
    date: "3 days ago",
    comment: "I would love to read more stories like this.",
    likes: 6,
  },
  {
    id: "9",
    name: "Bola",
    date: "4 days ago",
    comment: "Our traditional dishes carry so much meaning.",
    likes: 13,
  },
  {
    id: "10",
    name: "Nneka",
    date: "5 days ago",
    comment: "Thank you for sharing this beautiful story.",
    likes: 8,
  },
];

const StoryDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [isSaved, setIsSaved] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(1280);

  // Comments state
  const [comments, setComments] = useState(initialComments);
  const [showAllComments, setShowAllComments] = useState(false);
  const [commentText, setCommentText] = useState("");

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

  // Toggle story like
  const handleLike = () => {
    setIsLiked((previous) => !previous);
    setLikeCount((previous) => previous + (isLiked ? -1 : 1));
  };

  // Add a comment
  const handleAddComment = () => {
    const trimmedComment = commentText.trim();

    if (!trimmedComment) return;

    const newComment = {
      id: Date.now().toString(),
      name: "You",
      date: "Just now",
      comment: trimmedComment,
      likes: 0,
    };

    setComments((previous) => [newComment, ...previous].slice(0, 10));
    setCommentText("");
    Keyboard.dismiss();
  };

  const visibleComments = showAllComments ? comments : comments.slice(0, 2);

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
                {/* Like */}
                <Pressable
                  onPress={handleLike}
                  className="bg-background h-10 px-3 rounded-full flex-row items-center justify-center gap-1"
                >
                  <Ionicons
                    name={isLiked ? "heart" : "heart-outline"}
                    size={21}
                    color={isLiked ? "#E34D59" : "#873F30"}
                  />

                  <Text className="text-primary font-body-semibold text-xs">
                    {likeCount >= 1000
                      ? `${(likeCount / 1000).toFixed(1)}K`
                      : likeCount}
                  </Text>
                </Pressable>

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
        <View>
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

        {/* Comments Section */}
        <View className="mb-4">
          <View className="flex-row items-center justify-between">
            <Text className="text-2xl font-heading-bold text-primary">
              Comments ({comments.length})
            </Text>

            {comments.length > 2 && (
              <Pressable
                onPress={() => setShowAllComments(!showAllComments)}
                className="flex-row items-center gap-1"
              >
                <Text className="text-sm font-body-medium text-secondary">
                  {showAllComments ? "Show Less" : "See All"}
                </Text>

                <Ionicons
                  name={showAllComments ? "chevron-up" : "chevron-forward"}
                  size={16}
                  color="#C77B50"
                />
              </Pressable>
            )}
          </View>

          {/* Comment List */}
          <View className="mt-5 gap-5">
            {visibleComments.map((comment) => (
              <View key={comment.id} className="flex-row items-start gap-3">
                {/* Profile Icon */}
                <Ionicons name="person-circle" size={42} color="#C77B50" />

                <View className="flex-1">
                  {/* Name and Date */}
                  <View className="flex-row items-center justify-between">
                    <Text className="font-body-semibold text-text">
                      {comment.name}
                    </Text>

                    <Text className="text-xs font-body text-muted">
                      {comment.date}
                    </Text>
                  </View>

                  {/* Comment */}
                  <Text className="font-body text-text leading-5 mt-1">
                    {comment.comment}
                  </Text>

                  {/* Comment Actions */}
                  <View className="flex-row items-center gap-5 mt-2">
                    <View className="flex-row items-center gap-1">
                      <Ionicons
                        name="heart-outline"
                        size={16}
                        color="#806F64"
                      />

                      <Text className="text-xs font-body text-muted">
                        {comment.likes}
                      </Text>
                    </View>

                    <Pressable
                      onPress={() => setCommentText(`@${comment.name} `)}
                    >
                      <Text className="text-xs font-body-semibold text-secondary">
                        Reply
                      </Text>
                    </Pressable>
                  </View>
                </View>

                <Ionicons
                  name="ellipsis-horizontal"
                  size={20}
                  color="#806F64"
                />
              </View>
            ))}
          </View>

          {/* Add Comment */}
          <View className="flex-row items-center gap-2 mt-6 mb-10">
            <Ionicons name="person-circle" size={42} color="#873F30" />

            <TextInput
              value={commentText}
              onChangeText={setCommentText}
              placeholder="Add comment..."
              placeholderTextColor="#806F64"
              className="flex-1 py-4 px-4 rounded-full border border-border bg-card font-body text-text"
              returnKeyType="send"
              onSubmitEditing={handleAddComment}
            />

            <Pressable
              onPress={handleAddComment}
              disabled={!commentText.trim()}
              className="ml-1"
            >
              <Ionicons
                name="send"
                size={24}
                color={commentText.trim() ? "#873F30" : "#C5B8AE"}
              />
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default StoryDetails;
