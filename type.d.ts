import type { ImageSourcePropType } from "react-native";

declare global {
  interface QuickLore {
    id: string;
    dishName: string;
    region: string | string[];
    ethnicGroup: string;
    title: string;
    description: string;
    facts: string[];
    culturalSignificance: string;
    didYouKnow: string;
    image?: ImageSourcePropType;
    image1?: ImageSourcePropType;
    image2?: ImageSourcePropType;
    time: string;
  }
}
