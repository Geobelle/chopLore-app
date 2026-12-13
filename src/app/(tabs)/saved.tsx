import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import SavedCategory from "../../../components/savedComponents/savedComponentCategories";
import SavedRecipesCard from "../../../components/savedComponents/savedRecipesCard";
import SavedStoriesCard from "../../../components/savedComponents/savedStoriesCard";

const saved = () => {
  const [specificCategory, setSpecificCategory] = useState("recipes");
  return (
    <SafeAreaView className="flex-1 p-5 bg-background">
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text className="text-4xl font-heading-bold text-primary">Saved</Text>
        <SavedCategory
          selectedCategory={specificCategory}
          onSelectCategory={setSpecificCategory}
        />
        <View className="flex-1 mt-5">
          {specificCategory === "recipes" && <SavedRecipesCard />}

          {specificCategory === "stories" && <SavedStoriesCard />}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default saved;
