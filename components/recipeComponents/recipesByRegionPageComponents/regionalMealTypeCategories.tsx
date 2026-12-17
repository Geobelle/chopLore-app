import { FlatList, Pressable, Text, View } from "react-native";

const DishType = [
  { name: "All", id: "all" },
  { name: "Rice Dishes", id: "rice dishes" },
  { name: "Soup Dishes", id: "soups" },
  {
    name: "Stews & sauces",
    id: "stews & sauces",
  },
  { name: "Swallows", id: "swallows" },
  { name: "Snacks", id: "snacks" },
  { name: "Drinks", id: "drinks" },
  { name: "Tuber Dishes", id: "tuber dishes" },
  {
    name: "Grills & Roasts",
    id: "grills & roast",
  },
  { name: "Bean Dishes", id: "bean dishes" },
];

interface RecipeCategoryProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const RegionalMealTypeCategories = ({
  selectedCategory,
  onSelectCategory,
}: RecipeCategoryProps) => {
  return (
    <View className="mt-6">
      <FlatList
        data={DishType}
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

export default RegionalMealTypeCategories;
