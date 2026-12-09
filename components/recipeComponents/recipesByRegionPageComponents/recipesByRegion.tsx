import { Text, View } from "react-native";
import RegionalCategory from "./regionalCategory";

const RecipesByRegion = () => {
  return (
    <View>
      <Text className="text-2xl mb-2 font-heading-bold text-primary">
        Explore Nigeria
      </Text>
      <Text className="font-body-semibold w-4/5 text-text">
        Discover the rich culinary heritage across Nigeria's six geo political
        zones.
      </Text>
      <RegionalCategory />
    </View>
  );
};

export default RecipesByRegion;
