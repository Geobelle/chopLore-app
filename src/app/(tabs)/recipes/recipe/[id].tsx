import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  contributor,
  initialComments,
  recipes,
} from "../../../../../constants/staticData";

const Recipe = () => {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [showAllIngredients, setShowAllIngredients] = useState(false);
  const [showAllPreparation, setShowAllPreparation] = useState(false);
  const [showAllComments, setShowAllComments] = useState(false);

  const [comments, setComments] = useState(initialComments);
  const [commentText, setCommentText] = useState("");

  const selectedRecipe = recipes.find((item) => item.id === id);

  const handleAddComment = () => {
    const trimmedComment = commentText.trim();

    if (!trimmedComment) return;

    setComments((prev) =>
      [
        {
          id: Date.now().toString(),
          name: "You",
          date: "Just now",
          comment: trimmedComment,
          likes: 0,
        },
        ...prev,
      ].slice(0, 10),
    );

    setCommentText("");
    Keyboard.dismiss();
  };

  const visibleComments = showAllComments ? comments : comments.slice(0, 2);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1"
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
    >
      <SafeAreaView className="flex-1 p-5 bg-background">
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Recipe Image */}
          <View className="rounded-3xl h-60 overflow-hidden relative">
            <Image
              source={selectedRecipe?.image}
              className="absolute w-full h-full"
              resizeMode="cover"
            />

            <View className="p-4 absolute inset-0 bg-black/30">
              <View className="flex-row justify-between items-start">
                <Ionicons
                  name="arrow-back-circle"
                  size={40}
                  color="#fdfcfb"
                  onPress={() => router.back()}
                />

                <View className="flex-row gap-4">
                  <View className="bg-background flex-row items-center p-2 rounded-full gap-2">
                    <Ionicons name="heart" size={24} color="#FF0000" />
                    <Text>1.2K</Text>
                  </View>

                  <View className="bg-background p-2 rounded-full">
                    <Ionicons
                      name="bookmark-outline"
                      size={24}
                      color="#873F30"
                    />
                  </View>

                  <View className="bg-background p-2 rounded-full">
                    <Ionicons name="share-outline" size={24} color="#873F30" />
                  </View>
                </View>
              </View>
            </View>
          </View>

          {/* Recipe Details */}
          <View className="mt-4">
            <Text className="text-3xl font-heading-bold text-primary">
              {selectedRecipe?.name}
            </Text>

            <View className="flex-row mt-4 gap-2 items-start">
              <Text className="bg-card px-3 py-2 rounded-full capitalize text-primary font-body-medium shadow-md">
                {selectedRecipe?.category}
              </Text>

              <Text className="bg-card px-3 py-2 max-w-[70%] rounded-2xl text-primary font-body-medium shadow-md self-start">
                {Array.isArray(selectedRecipe?.region)
                  ? selectedRecipe.region.join(", ")
                  : selectedRecipe?.region}
              </Text>
            </View>

            <View className="flex-row mt-4 gap-4">
              <View className="flex-row gap-2 items-center">
                <Ionicons name="timer-outline" size={20} color="#873F30" />
                <Text className="text-text text-lg font-body-semibold">
                  30 mins
                </Text>
              </View>

              <View className="flex-row items-center gap-2">
                <Ionicons name="restaurant-outline" size={20} color="#873F30" />
                <Text className="text-text text-lg font-body-semibold">
                  4 servings
                </Text>
              </View>
            </View>

            <Text className="mt-4 text-text font-body-medium">
              {selectedRecipe?.description}
            </Text>
          </View>

          {/* Contributor */}
          <Pressable
            onPress={() => router.push("/contributor/2")}
            className="mt-6 p-4 rounded-2xl bg-card"
          >
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-sm font-body-semibold text-secondary">
                RECIPE CONTRIBUTOR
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

          {/* Ingredients */}
          <View className="mt-4">
            <Text className="text-2xl font-heading-bold text-primary">
              Ingredients
            </Text>

            <View className="gap-4 mt-4">
              {selectedRecipe?.ingredients
                .slice(0, showAllIngredients ? undefined : 3)
                .map((ingredient) => (
                  <View
                    key={ingredient.id}
                    className="flex-row items-center justify-between"
                  >
                    <View className="flex-row items-center gap-3 flex-1">
                      <View className="w-5 h-5 rounded-md border-2 border-primary" />

                      <Text className="font-body text-text flex-1">
                        {ingredient.name}
                      </Text>
                    </View>

                    <Text className="font-body-medium text-secondary">
                      {ingredient.quantity}
                    </Text>
                  </View>
                ))}
            </View>

            {(selectedRecipe?.ingredients.length ?? 0) > 3 && (
              <Pressable
                onPress={() => setShowAllIngredients(!showAllIngredients)}
                className="mt-6 flex-row justify-center items-center gap-1"
              >
                <Text className="font-body-semibold text-primary">
                  {showAllIngredients ? "Show Less" : "Show More"}
                </Text>

                <Ionicons
                  name={showAllIngredients ? "chevron-up" : "chevron-down"}
                  size={18}
                  color="#873F30"
                />
              </Pressable>
            )}
          </View>

          {/* Preparation */}
          <View className="mt-4 pt-4 border-t border-secondary">
            <Text className="text-2xl font-heading-bold text-primary">
              Preparation
            </Text>

            <View className="gap-4 mt-4">
              {selectedRecipe?.Preparation.slice(
                0,
                showAllPreparation ? undefined : 3,
              ).map((preparation) => (
                <View
                  key={preparation.id}
                  className="flex-row items-center gap-3"
                >
                  <View className="w-5 h-5 rounded-md border-2 border-primary" />

                  <Text className="font-body text-text flex-1">
                    {preparation.name}
                  </Text>
                </View>
              ))}
            </View>

            {(selectedRecipe?.Preparation.length ?? 0) > 3 && (
              <Pressable
                onPress={() => setShowAllPreparation(!showAllPreparation)}
                className="mt-6 flex-row justify-center items-center gap-1"
              >
                <Text className="font-body-semibold text-primary">
                  {showAllPreparation ? "Show Less" : "Show More"}
                </Text>

                <Ionicons
                  name={showAllPreparation ? "chevron-up" : "chevron-down"}
                  size={18}
                  color="#873F30"
                />
              </Pressable>
            )}
          </View>

          {/* Comments */}
          <View className="mt-6 pt-5 mb-10 border-t border-secondary">
            {/* Comments Header */}
            <View className="flex-row items-center justify-between">
              <Text className="text-2xl font-heading-bold text-primary">
                Comments ({comments.length})
              </Text>

              {comments.length > 2 && (
                <Pressable
                  onPress={() => setShowAllComments(!showAllComments)}
                  className="flex-row items-center gap-1"
                >
                  <Text className="text-sm font-body-semibold text-secondary">
                    {showAllComments ? "Show Less" : "See all"}
                  </Text>

                  <Ionicons
                    name={showAllComments ? "chevron-up" : "chevron-forward"}
                    size={16}
                    color="#C77B50"
                  />
                </Pressable>
              )}
            </View>

            {/* Comments List */}
            <View className="mt-5">
              {visibleComments.map((comment, index) => (
                <View
                  key={comment.id}
                  className={`flex-row gap-3 pb-4 ${
                    index !== visibleComments.length - 1
                      ? "mb-4 border-b border-border"
                      : ""
                  }`}
                >
                  {/* Profile Icon */}
                  <Ionicons name="person-circle" size={44} color="#C77B50" />

                  {/* Comment Details */}
                  <View className="flex-1">
                    <View className="flex-row items-center flex-wrap gap-2">
                      <Text className="font-body-semibold text-primary">
                        {comment.name}
                      </Text>

                      <Text className="text-xs font-body text-muted">
                        • {comment.date}
                      </Text>
                    </View>

                    <Text className="font-body text-text mt-2 leading-5">
                      {comment.comment}
                    </Text>

                    {/* Comment Actions */}
                    <View className="flex-row items-center gap-5 mt-3">
                      <View className="flex-row items-center gap-1">
                        <Ionicons
                          name="heart-outline"
                          size={19}
                          color="#873F30"
                        />
                        <Text className="text-sm font-body text-secondary">
                          {comment.likes}
                        </Text>
                      </View>

                      <Pressable
                        onPress={() => setCommentText(`@${comment.name} `)}
                        className="flex-row items-center gap-1"
                      >
                        <Ionicons
                          name="chatbubble-outline"
                          size={18}
                          color="#873F30"
                        />

                        <Text className="text-sm font-body text-secondary">
                          Reply
                        </Text>
                      </Pressable>
                    </View>
                  </View>

                  {/* More Options Icon */}
                  <Ionicons
                    name="ellipsis-horizontal"
                    size={20}
                    color="#806F64"
                  />
                </View>
              ))}
            </View>

            {/* Add Comment */}
            <View className="flex-row items-center gap-2 mt-3">
              <Ionicons name="person-circle" size={42} color="#873F30" />

              <TextInput
                value={commentText}
                onChangeText={setCommentText}
                placeholder="Add a comment..."
                placeholderTextColor="#806F64"
                className="flex-1 py-3 px-4 rounded-full border border-border bg-card font-body text-text"
                returnKeyType="send"
                onSubmitEditing={handleAddComment}
              />

              <Pressable
                onPress={handleAddComment}
                className="p-2"
                disabled={!commentText.trim()}
              >
                <Ionicons
                  name="send"
                  size={24}
                  color={commentText.trim() ? "primary" : "secondary"}
                />
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

export default Recipe;
