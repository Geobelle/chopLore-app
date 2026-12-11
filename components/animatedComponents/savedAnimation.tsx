import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";

const SavedAnimation = () => {
  const [bookmarked, setBookmarked] = useState(false);
  const rotation = useSharedValue(0);
  const bookmarkScale = useSharedValue(1);

  const handleBookmarkPress = () => {
    setBookmarked((prev) => !prev);

    bookmarkScale.value = withSequence(
      withTiming(1.2, { duration: 150 }),
      withSpring(1),
    );

    rotation.value = withSequence(
      withTiming(-2, { duration: 250 }),
      withSpring(0),
    );
  };
  const bookmarkAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: bookmarkScale.value },
      { rotate: `${rotation.value}deg` },
    ],
  }));

  return (
    <Animated.View style={bookmarkAnimatedStyle}>
      <Pressable onPress={handleBookmarkPress}>
        {bookmarked ? (
          <Ionicons name="bookmark" size={24} color="#873F30" />
        ) : (
          <Ionicons name="bookmark-outline" size={24} color="#873F30" />
        )}
      </Pressable>
    </Animated.View>
  );
};

export default SavedAnimation;
