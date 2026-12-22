import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import ContributorAbout from "../../../components/contributorComponents/contributorAbout";
import ContributorHeader from "../../../components/contributorComponents/contributorHeader";
import ContributorRecipes from "../../../components/contributorComponents/contributorRecipes";
import ContributorStories from "../../../components/contributorComponents/contributorStory";
import ContributorTabs from "../../../components/contributorComponents/contributorTabs";
import { contributor } from "../../../constants/staticData";

type TabType = "Recipes" | "Stories" | "About";
type Props = {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
};

const ContributorDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  console.log("CONTRIBUTOR SCREEN LOADED");

  const [activeTab, setActiveTab] = useState<TabType>("Recipes");

  // Check whether the requested contributor exists
  const selectedContributor =
    String(id) === String(contributor.id) ? contributor : null;

  if (!selectedContributor) {
    return (
      <SafeAreaView className="flex-1 bg-background items-center justify-center">
        <Text className="text-primary font-heading-bold text-lg">
          Contributor not found
        </Text>

        <Text
          className="text-secondary font-body mt-3"
          onPress={() => router.back()}
        >
          Go back
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 p-5 bg-background">
      <ScrollView showsVerticalScrollIndicator={false}>
        <ContributorHeader />

        <View className=" pt-4 pb-10">
          <ContributorTabs activeTab={activeTab} setActiveTab={setActiveTab} />

          {activeTab === "Recipes" && <ContributorRecipes />}

          {activeTab === "Stories" && <ContributorStories />}

          {activeTab === "About" && <ContributorAbout />}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ContributorDetails;
