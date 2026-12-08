import { FlatList, Pressable, Text, View } from "react-native";

const category = [
  { name: "Explore", id: "explore" },
  { name: "By Category", id: "category" },
  { name: "By Region", id: "region" },
];

interface RecipeCategoryProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const RecipeCategory = ({
  selectedCategory,
  onSelectCategory,
}: RecipeCategoryProps) => {
  return (
    <View className="mt-6">
      <FlatList
        data={category}
        renderItem={({ item }) => {
          const isSelected = selectedCategory === item.id;

          return (
            <Pressable
              onPress={() => onSelectCategory(item.id)}
              className={`mx-2 px-5 py-2 rounded-3xl ${
                isSelected ? "bg-primary" : "bg-card"
              }`}
            >
              <Text
                className={`font-heading-medium text-lg ${
                  isSelected ? "text-background" : "text-text"
                }`}
              >
                {item.name}
              </Text>
            </Pressable>
          );
        }}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

export default RecipeCategory;
