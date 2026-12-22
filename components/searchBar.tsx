import { Ionicons } from "@expo/vector-icons";
import { Pressable, TextInput, View } from "react-native";

type SearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
};

const SearchBar = ({ value, onChangeText }: SearchBarProps) => {
  return (
    <View className="flex-row items-center bg-white border border-border rounded-2xl px-4 h-14">
      <Ionicons name="search-outline" size={22} color="#806F64" />

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Search food stories..."
        placeholderTextColor="#806F64"
        className="flex-1 ml-3 text-text font-body text-base"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
      />

      {value.length > 0 && (
        <Pressable onPress={() => onChangeText("")} hitSlop={10}>
          <Ionicons name="close-circle" size={20} color="#806F64" />
        </Pressable>
      )}
    </View>
  );
};

export default SearchBar;
