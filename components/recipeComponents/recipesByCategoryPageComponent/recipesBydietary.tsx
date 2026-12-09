import { Image, Pressable, Text, View } from "react-native";
import icons from "../../../constants/icons";

const diet = [
  { name: "Vegan", id: "vegan", image: icons.vegan },
  { name: "Vegetarian", id: "vegetarian", image: icons.vegetarian },
  {
    name: "Seafood",
    id: "seafood",
    image: icons.seafood,
  },
  { name: "Nut Free", id: "nutFree", image: icons.nutFree },
  { name: "Dairy Free", id: "dairyFree", image: icons.dairyFree },
  { name: "Gluten Free", id: "glutenFree", image: icons.glutenFree },
  { name: "Contains Eggs", id: "containsEggs", image: icons.containsEggs },
  {
    name: "Contains Meat",
    id: "containsMeat",
    image: icons.containsMeat,
  },
];

const RecipesBydietary = () => {
  return (
    <View className="mt-6 mb-20">
      <Text className="text-xl mb-4 font-heading-bold text-text">
        Diet & Preference
      </Text>
      <View className="flex-row flex-wrap gap-3 ">
        {diet.map((item) => (
          <Pressable
            key={item.id}
            className="bg-card items-center gap-2 w-auto  rounded-full flex-row px-3 py-2 border border-border overflow-hidden"
          >
            <Image
              source={item.image}
              style={{ width: 24, height: 24 }}
              resizeMode="cover"
            />

            <Text className="font-heading-medium text-text ">{item.name}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
};

export default RecipesBydietary;

// Vegetarian	No meat, fish, or seafood
// Vegan	No animal-derived ingredients
// Dairy-Free	No milk, butter, cheese, or other dairy
// Gluten-Free	No wheat, barley, or rye ingredients
// Nut-Free	No groundnuts, peanuts, or tree nuts
// Seafood	Contains fish, prawns, crayfish, or other seafood
// Contains Meat	Contains beef, goat meat, chicken, or other meat
// Contains Eggs	Contains eggs
