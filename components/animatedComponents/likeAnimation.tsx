import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";

const LikeAnimation = () => {
  const [heartPressed, setHeartPressed] = useState(false);
  const scale = useSharedValue(1);
  const handlePress = () => {
    setHeartPressed((prev) => !prev);
    scale.value = withSequence(
      withTiming(0.8, { duration: 100 }),
      withSpring(1, {
        damping: 15,
        stiffness: 150,
      }),
    );
  };
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));
  return (
    <View>
      <Animated.View style={animatedStyle}>
        <Pressable onPress={handlePress}>
          {heartPressed ? (
            <Ionicons name="heart" size={25} color="#FF0000" />
          ) : (
            <Ionicons name="heart-outline" size={25} color="#873F30" />
          )}
        </Pressable>
      </Animated.View>
    </View>
  );
};

export default LikeAnimation;
