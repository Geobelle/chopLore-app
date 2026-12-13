import { FlatList, Pressable, Text, View } from "react-native";

const category = [
  { name: "Recipes", id: "recipes" },
  { name: "Stories", id: "stories" },
];

interface SavedCategoryProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const SavedCategory = ({
  selectedCategory,
  onSelectCategory,
}: SavedCategoryProps) => {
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

export default SavedCategory;
