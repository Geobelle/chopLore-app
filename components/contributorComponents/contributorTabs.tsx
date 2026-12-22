import { Pressable, Text, View } from "react-native";

export type TabType = "Recipes" | "Stories" | "About";
type Props = {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
};

const ContributorTabs = ({ activeTab, setActiveTab }: Props) => {
  const tabs: TabType[] = ["Recipes", "Stories", "About"];

  return (
    <View className="flex-row gap-2 p-2 bg-background rounded-full">
      {tabs.map((tab) => (
        <Pressable
          key={tab}
          onPress={() => setActiveTab(tab)}
          className={`flex-1 py-3 rounded-full items-center ${
            activeTab === tab ? "bg-primary" : "bg-card"
          }`}
        >
          <Text
            className={`font-body-semibold ${
              activeTab === tab ? "text-white" : "text-primary"
            }`}
          >
            {tab}
          </Text>
        </Pressable>
      ))}
    </View>
  );
};

export default ContributorTabs;
