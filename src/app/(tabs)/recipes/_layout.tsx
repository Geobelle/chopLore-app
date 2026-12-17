import { Stack } from "expo-router";

const RecipesLayout = () => {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="categories/[id]" />
      <Stack.Screen name="regions/[id]" />
      <Stack.Screen name="recipe/[id]" />
    </Stack>
  );
};

export default RecipesLayout;
