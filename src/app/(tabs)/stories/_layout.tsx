import { Stack } from "expo-router";

const StoriesLayout = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="regions/[id]" />
      <Stack.Screen name="story/[id]" />
    </Stack>
  );
};

export default StoriesLayout;
