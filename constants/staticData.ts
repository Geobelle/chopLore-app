import recipeImages from "./recipeImages";

import profile from "@/assets/images/profile.jpg";

export default {
  profile,
};

export const recipes = [
  {
    id: "egusi-soup",
    name: "Egusi Soup",
    description:
      "A rich and hearty Nigerian soup made with ground melon seeds, leafy vegetables, assorted meat and traditional spices. A favourite served with swallow.",
    prepTime: "45 mins",
    servingSize: "4 servings",
    image: recipeImages.egusi,
    category: "soups",
    region: "Multiple Regions",
    ingredients: [
      { id: "egusi", name: "Ground egusi", quantity: "2 cups" },
      { id: "crayfish", name: "Ground crayfish", quantity: "3 tbsp" },
      { id: "stockfish", name: "Stockfish", quantity: "2 pieces" },
      { id: "pepper", name: "Fresh pepper", quantity: "4" },
      { id: "meat-stock", name: "Meat stock", quantity: "2 cups" },
      { id: "meat", name: "Assorted meat", quantity: "500g" },
      { id: "palm-oil", name: "Palm oil", quantity: "½ cup" },
      { id: "vegetables", name: "Ugu leaves", quantity: "2 cups" },
      { id: "seasoning", name: "Seasoning cubes", quantity: "2" },
      { id: "onion", name: "Onion", quantity: "1" },
      { id: "salt", name: "Salt", quantity: "To taste" },
    ],
    Preparation: [
      {
        id: "1",
        name: "Wash and season the assorted meat with onions, seasoning cubes and salt. Cook until tender.",
      },
      {
        id: "2",
        name: "Grind the egusi seeds into powder and mix with a little water to form a thick paste.",
      },
      { id: "3", name: "Heat palm oil in a pot and add chopped onions." },
      {
        id: "4",
        name: "Add blended pepper and cook until the mixture thickens.",
      },
      {
        id: "5",
        name: "Add the egusi paste in small portions and allow it to form soft lumps.",
      },
      {
        id: "6",
        name: "Pour in the meat stock and add cooked meat, stockfish and crayfish.",
      },
      { id: "7", name: "Cover and simmer until the egusi is fully cooked." },
      {
        id: "8",
        name: "Add washed ugu leaves and cook for a few more minutes.",
      },
      {
        id: "9",
        name: "Taste and adjust seasoning. Serve hot with your preferred swallow.",
      },
    ],
  },

  {
    id: "jollof-rice",
    name: "Jollof Rice",
    description:
      "A beloved West African rice dish cooked in a rich tomato and pepper sauce with aromatic spices. Known for its smoky flavour and vibrant red colour.",
    prepTime: "50 mins",
    servingSize: "5 servings",
    image: recipeImages.jollof,
    category: "rice dishes",
    region: "Multiple Regions",
    ingredients: [
      { id: "rice", name: "Long-grain parboiled rice", quantity: "3 cups" },
      { id: "tomatoes", name: "Fresh tomatoes", quantity: "5" },
      { id: "pepper", name: "Red bell pepper", quantity: "2" },
      { id: "scotch-bonnet", name: "Scotch bonnet pepper", quantity: "2" },
      { id: "tomato-paste", name: "Tomato paste", quantity: "3 tbsp" },
      { id: "onion", name: "Onions", quantity: "2" },
      { id: "vegetable-oil", name: "Vegetable oil", quantity: "½ cup" },
      { id: "stock", name: "Chicken stock", quantity: "3 cups" },
      { id: "thyme", name: "Dried thyme", quantity: "1 tsp" },
      { id: "curry", name: "Curry powder", quantity: "1 tsp" },
      { id: "bay-leaves", name: "Bay leaves", quantity: "2" },
      { id: "seasoning", name: "Seasoning cubes", quantity: "2" },
      { id: "salt", name: "Salt", quantity: "To taste" },
    ],
    Preparation: [
      {
        id: "1",
        name: "Blend tomatoes, red bell peppers, scotch bonnet peppers and one onion until smooth.",
      },
      {
        id: "2",
        name: "Boil the blended mixture until most of the liquid evaporates.",
      },
      {
        id: "3",
        name: "Heat vegetable oil in a pot and fry chopped onions with tomato paste.",
      },
      {
        id: "4",
        name: "Add the reduced pepper mixture and fry until the sauce thickens.",
      },
      {
        id: "5",
        name: "Season with thyme, curry powder, bay leaves, seasoning cubes and salt.",
      },
      { id: "6", name: "Pour in the chicken stock and bring to a boil." },
      {
        id: "7",
        name: "Wash the rice and add it to the sauce. Stir to combine.",
      },
      {
        id: "8",
        name: "Cover tightly and cook on low heat until the rice is tender, adding a little water if needed.",
      },
      {
        id: "9",
        name: "Fluff the rice and serve with fried plantain, chicken or your preferred side.",
      },
    ],
  },

  {
    id: "oha-soup",
    name: "Oha Soup",
    description:
      "A traditional Igbo delicacy made with tender oha leaves, cocoyam thickener, palm oil and assorted meat. Its distinctive earthy flavour makes it a treasured southeastern dish.",
    prepTime: "55 mins",
    servingSize: "4 servings",
    image: recipeImages.ohaSoup,
    category: "soups",
    region: "South East",
    ingredients: [
      { id: "oha", name: "Fresh oha leaves", quantity: "2 cups" },
      { id: "cocoyam", name: "Cocoyam", quantity: "5 small pieces" },
      { id: "meat", name: "Assorted meat", quantity: "500g" },
      { id: "stockfish", name: "Stockfish", quantity: "2 pieces" },
      { id: "dry-fish", name: "Dry fish", quantity: "1 medium" },
      { id: "palm-oil", name: "Palm oil", quantity: "½ cup" },
      { id: "crayfish", name: "Ground crayfish", quantity: "3 tbsp" },
      { id: "pepper", name: "Fresh pepper", quantity: "3" },
      { id: "ogiri", name: "Ogiri", quantity: "1 tsp" },
      { id: "seasoning", name: "Seasoning cubes", quantity: "2" },
      { id: "salt", name: "Salt", quantity: "To taste" },
    ],
    Preparation: [
      {
        id: "1",
        name: "Wash and season the assorted meat and stockfish. Cook until tender.",
      },
      {
        id: "2",
        name: "Boil the cocoyam until soft, peel and pound into a smooth paste.",
      },
      {
        id: "3",
        name: "Add palm oil, ground crayfish, pepper and ogiri to the meat stock.",
      },
      { id: "4", name: "Add the dry fish and allow the mixture to simmer." },
      {
        id: "5",
        name: "Add the cocoyam paste in small portions and stir until the soup thickens.",
      },
      {
        id: "6",
        name: "Allow the soup to cook until the cocoyam dissolves completely.",
      },
      {
        id: "7",
        name: "Wash the oha leaves and gently tear them into smaller pieces.",
      },
      { id: "8", name: "Add the oha leaves and cook for about 3 minutes." },
      {
        id: "9",
        name: "Adjust seasoning and serve hot with fufu or pounded yam.",
      },
    ],
  },

  {
    id: "efo-riro",
    name: "Efo Riro",
    description:
      "A flavourful Yoruba vegetable soup prepared with leafy greens, assorted meat, pepper and palm oil. A colourful and satisfying staple in southwestern Nigerian cuisine.",
    prepTime: "40 mins",
    servingSize: "4 servings",
    image: recipeImages.efo,
    category: "soups",
    region: "South West",
    ingredients: [
      { id: "spinach", name: "Spinach or ugu", quantity: "4 cups" },
      { id: "pepper", name: "Red bell peppers", quantity: "3" },
      { id: "scotch-bonnet", name: "Scotch bonnet peppers", quantity: "2" },
      { id: "tomatoes", name: "Tomatoes", quantity: "3" },
      { id: "meat", name: "Assorted meat", quantity: "400g" },
      { id: "palm-oil", name: "Palm oil", quantity: "½ cup" },
      { id: "crayfish", name: "Ground crayfish", quantity: "2 tbsp" },
      { id: "dry-fish", name: "Dry fish", quantity: "1 medium" },
      { id: "onion", name: "Onion", quantity: "1" },
      { id: "seasoning", name: "Seasoning cubes", quantity: "2" },
      { id: "salt", name: "Salt", quantity: "To taste" },
    ],
    Preparation: [
      {
        id: "1",
        name: "Season and boil the assorted meat until tender. Reserve the stock.",
      },
      { id: "2", name: "Blend the peppers and tomatoes coarsely." },
      { id: "3", name: "Heat palm oil in a pot and sauté chopped onions." },
      {
        id: "4",
        name: "Add the blended pepper mixture and cook until the water reduces.",
      },
      { id: "5", name: "Add crayfish, seasoning cubes and salt." },
      {
        id: "6",
        name: "Add the cooked meat, dry fish and a little meat stock.",
      },
      { id: "7", name: "Stir and allow everything to simmer." },
      { id: "8", name: "Add the washed and chopped vegetables." },
      {
        id: "9",
        name: "Stir gently and cook for a few minutes before serving.",
      },
    ],
  },

  {
    id: "ofada-rice",
    name: "Ofada Rice and Ayamase",
    description:
      "A traditional southwestern Nigerian meal featuring locally grown unpolished rice served with ayamase, a rich green pepper sauce cooked with assorted meats.",
    prepTime: "60 mins",
    servingSize: "4 servings",
    image: recipeImages.ofada,
    category: "rice dishes",
    region: "South West",
    ingredients: [
      { id: "ofada-rice", name: "Ofada rice", quantity: "3 cups" },
      { id: "green-pepper", name: "Green bell peppers", quantity: "5" },
      {
        id: "scotch-bonnet",
        name: "Green scotch bonnet peppers",
        quantity: "4",
      },
      { id: "onion", name: "Onions", quantity: "2" },
      { id: "palm-oil", name: "Palm oil", quantity: "¾ cup" },
      { id: "assorted-meat", name: "Assorted meat", quantity: "400g" },
      { id: "boiled-eggs", name: "Boiled eggs", quantity: "2" },
      { id: "locust-beans", name: "Iru (locust beans)", quantity: "2 tbsp" },
      { id: "seasoning", name: "Seasoning cubes", quantity: "2" },
      { id: "salt", name: "Salt", quantity: "To taste" },
    ],
    Preparation: [
      { id: "1", name: "Pick and wash the Ofada rice thoroughly." },
      { id: "2", name: "Cook the rice in salted water until soft and fluffy." },
      { id: "3", name: "Season and boil the assorted meat until tender." },
      { id: "4", name: "Blend the green peppers and onions coarsely." },
      {
        id: "5",
        name: "Bleach the palm oil carefully in a covered pot, then allow it to cool slightly.",
      },
      { id: "6", name: "Add chopped onions and iru to the palm oil." },
      {
        id: "7",
        name: "Add the blended pepper mixture and cook until the water reduces.",
      },
      {
        id: "8",
        name: "Add the cooked meat, seasoning cubes and salt. Simmer until well combined.",
      },
      {
        id: "9",
        name: "Serve the ayamase alongside Ofada rice and boiled eggs.",
      },
    ],
  },

  {
    id: "akara",
    name: "Akara",
    description:
      "A popular Nigerian breakfast snack made from peeled black-eyed beans blended with pepper and onions, then deep-fried into golden, crispy bean cakes.",
    prepTime: "35 mins",
    servingSize: "4 servings",
    image: recipeImages.akara,
    category: "bean dishes",
    region: "South West",
    ingredients: [
      { id: "beans", name: "Black-eyed beans", quantity: "2 cups" },
      { id: "onion", name: "Onion", quantity: "1 medium" },
      { id: "pepper", name: "Scotch bonnet pepper", quantity: "2" },
      { id: "salt", name: "Salt", quantity: "To taste" },
      { id: "vegetable-oil", name: "Vegetable oil", quantity: "For frying" },
    ],
    Preparation: [
      {
        id: "1",
        name: "Soak the beans briefly and remove the outer skins by rubbing them between your palms.",
      },
      { id: "2", name: "Rinse the peeled beans thoroughly." },
      {
        id: "3",
        name: "Blend the beans with a small amount of water until smooth and thick.",
      },
      { id: "4", name: "Add chopped onions and pepper." },
      { id: "5", name: "Beat the mixture thoroughly until light and fluffy." },
      { id: "6", name: "Add salt and mix gently." },
      { id: "7", name: "Heat vegetable oil in a deep frying pan." },
      { id: "8", name: "Scoop portions of the mixture into the hot oil." },
      {
        id: "9",
        name: "Fry until golden brown on both sides. Drain and serve warm.",
      },
    ],
  },

  {
    id: "moi-moi",
    name: "Moi Moi",
    description:
      "A soft and savoury steamed bean pudding made from blended peeled beans, peppers, onions and spices. Often enjoyed as a breakfast dish or side to rice.",
    prepTime: "60 mins",
    servingSize: "5 servings",
    image: recipeImages.moimoi,
    category: "bean dishes",
    region: "South West",
    ingredients: [
      { id: "beans", name: "Black-eyed beans", quantity: "2 cups" },
      { id: "pepper", name: "Red bell pepper", quantity: "1" },
      { id: "scotch-bonnet", name: "Scotch bonnet pepper", quantity: "2" },
      { id: "onion", name: "Onion", quantity: "1" },
      { id: "vegetable-oil", name: "Vegetable oil", quantity: "¼ cup" },
      { id: "eggs", name: "Boiled eggs", quantity: "2" },
      { id: "crayfish", name: "Ground crayfish", quantity: "2 tbsp" },
      { id: "seasoning", name: "Seasoning cubes", quantity: "2" },
      { id: "salt", name: "Salt", quantity: "To taste" },
      { id: "water", name: "Water", quantity: "As needed" },
    ],
    Preparation: [
      { id: "1", name: "Soak the beans and remove their skins completely." },
      {
        id: "2",
        name: "Rinse the beans and blend with peppers and onions until smooth.",
      },
      { id: "3", name: "Pour the mixture into a bowl." },
      {
        id: "4",
        name: "Add vegetable oil, crayfish, seasoning cubes and salt.",
      },
      {
        id: "5",
        name: "Add water gradually until the mixture reaches a smooth, pourable consistency.",
      },
      { id: "6", name: "Slice the boiled eggs and set aside." },
      {
        id: "7",
        name: "Pour the mixture into moi moi containers and add egg slices.",
      },
      {
        id: "8",
        name: "Place the containers in a pot with water and steam until firm and cooked through.",
      },
      { id: "9", name: "Allow to cool slightly before serving." },
    ],
  },

  {
    id: "banga-soup",
    name: "Banga Soup",
    description:
      "A traditional Niger Delta soup made from fresh palm fruit extract, aromatic spices and seafood or assorted meat. It is especially popular among the Urhobo and Itsekiri people.",
    prepTime: "60 mins",
    servingSize: "4 servings",
    image: recipeImages.bangaSoup,
    category: "soups",
    region: "South South",
    ingredients: [
      { id: "palm-fruit", name: "Palm fruit extract", quantity: "1 litre" },
      { id: "catfish", name: "Fresh catfish", quantity: "1 medium" },
      { id: "stockfish", name: "Stockfish", quantity: "2 pieces" },
      { id: "dry-fish", name: "Dry fish", quantity: "1 medium" },
      { id: "crayfish", name: "Ground crayfish", quantity: "2 tbsp" },
      { id: "banga-spice", name: "Banga spice blend", quantity: "2 tbsp" },
      { id: "beletete", name: "Beletete leaves", quantity: "1 handful" },
      { id: "pepper", name: "Fresh pepper", quantity: "3" },
      { id: "onion", name: "Onion", quantity: "1" },
      { id: "seasoning", name: "Seasoning cubes", quantity: "2" },
      { id: "salt", name: "Salt", quantity: "To taste" },
    ],
    Preparation: [
      {
        id: "1",
        name: "Pour the palm fruit extract into a pot and bring to a boil.",
      },
      {
        id: "2",
        name: "Allow the extract to cook until it thickens slightly and the oil begins to rise.",
      },
      {
        id: "3",
        name: "Add chopped onions, pepper and the banga spice blend.",
      },
      {
        id: "4",
        name: "Add stockfish and dry fish. Allow to cook until tender.",
      },
      { id: "5", name: "Add ground crayfish and seasoning cubes." },
      { id: "6", name: "Add the catfish carefully to avoid breaking it." },
      { id: "7", name: "Simmer until the fish is cooked through." },
      { id: "8", name: "Add the beletete leaves and stir gently." },
      { id: "9", name: "Adjust seasoning and serve with starch or fufu." },
    ],
  },

  {
    id: "tuwo-shinkafa",
    name: "Tuwo Shinkafa",
    description:
      "A traditional northern Nigerian swallow made from soft rice cooked and mashed into a smooth, thick dough. Commonly served with miyan kuka or other northern soups.",
    prepTime: "35 mins",
    servingSize: "4 servings",
    image: recipeImages.tuwo,
    category: "swallows",
    region: "North West",
    ingredients: [
      { id: "rice", name: "Short-grain rice", quantity: "2 cups" },
      { id: "water", name: "Water", quantity: "5 cups" },
    ],
    Preparation: [
      {
        id: "1",
        name: "Wash the rice thoroughly to remove excess starch and dirt.",
      },
      { id: "2", name: "Place the rice in a pot and add water." },
      {
        id: "3",
        name: "Cook over medium heat until the rice becomes very soft.",
      },
      {
        id: "4",
        name: "Mash the rice with a wooden spoon or traditional masher.",
      },
      {
        id: "5",
        name: "Continue stirring until it forms a smooth and stretchy dough.",
      },
      { id: "6", name: "Add a little hot water if the mixture is too thick." },
      { id: "7", name: "Cover and allow to steam for a few minutes." },
      { id: "8", name: "Stir again until smooth." },
      {
        id: "9",
        name: "Shape into portions and serve with your preferred northern Nigerian soup.",
      },
    ],
  },

  {
    id: "yam-porridge",
    name: "Yam Porridge (Asaro)",
    description:
      "A comforting Yoruba-style yam dish cooked in a rich pepper sauce with palm oil, leafy vegetables and traditional seasonings. Soft, hearty and full of flavour.",
    prepTime: "40 mins",
    servingSize: "4 servings",
    image: recipeImages.yamPorridge,
    category: "yam dishes",
    region: "South West",
    ingredients: [
      { id: "yam", name: "White yam", quantity: "1 medium tuber" },
      { id: "pepper", name: "Red bell pepper", quantity: "2" },
      { id: "scotch-bonnet", name: "Scotch bonnet pepper", quantity: "2" },
      { id: "onion", name: "Onion", quantity: "1" },
      { id: "palm-oil", name: "Palm oil", quantity: "⅓ cup" },
      { id: "crayfish", name: "Ground crayfish", quantity: "2 tbsp" },
      { id: "smoked-fish", name: "Smoked fish", quantity: "1 medium" },
      { id: "ugu", name: "Ugu leaves", quantity: "1 cup" },
      { id: "seasoning", name: "Seasoning cubes", quantity: "2" },
      { id: "salt", name: "Salt", quantity: "To taste" },
      { id: "water", name: "Water", quantity: "As needed" },
    ],
    Preparation: [
      {
        id: "1",
        name: "Peel the yam, wash thoroughly and cut into medium-sized cubes.",
      },
      { id: "2", name: "Blend the peppers and onion until smooth." },
      {
        id: "3",
        name: "Place the yam in a pot and add the blended pepper mixture.",
      },
      { id: "4", name: "Add water until the yam is partially covered." },
      { id: "5", name: "Add palm oil, crayfish, seasoning cubes and salt." },
      { id: "6", name: "Cover and cook until the yam becomes soft." },
      { id: "7", name: "Add smoked fish and gently stir." },
      { id: "8", name: "Mash a few yam pieces to thicken the porridge." },
      { id: "9", name: "Add ugu leaves, simmer briefly and serve warm." },
    ],
  },
];

export const quickLore = [
  {
    id: "oha-soup-lore",
    dishName: "Oha Soup",
    region: "Southeastern Nigeria",
    ethnicGroup: "Igbo",
    title: "A taste of Igbo tradition",
    description:
      "Oha soup, also known as ora soup. It is especially associated with southeastern Nigerian home cooking and celebrations.",
    facts: [
      "Oha leaves are traditionally hand-torn rather than sliced with a knife.",
      "Cocoyam is commonly used to give the soup its rich, thick consistency.",
      "The soup is often served at family gatherings and special occasions.",
    ],
    culturalSignificance:
      "For many Igbo families, traditional soups like Oha are an important part of hospitality, family gatherings and preserving culinary heritage.",
    didYouKnow:
      "The distinctive leaves used in Oha soup are known for their delicate texture and unique aroma.",
    image: recipeImages.ohaSoup,
    time: "5 mins read",
  },

  {
    id: "ofada-rice-lore",
    dishName: "Ofada Rice",
    region: "Southwestern Nigeria",
    ethnicGroup: "Yoruba",
    title: "The pride of local rice",
    description:
      "Ofada rice is a locally grown, unpolished rice variety associated with southwestern Nigeria. It is commonly served with ayamase, a rich pepper sauce made with green peppers, palm oil and assorted meats.",
    facts: [
      "Ofada rice is named after Ofada, a town in Ogun State.",
      "Its grains are often less polished than conventional imported rice.",
      "It is traditionally paired with ayamase, also called designer stew.",
    ],
    culturalSignificance:
      "Ofada rice represents the importance of locally cultivated ingredients in Yoruba food culture. Its pairing with ayamase has become a celebrated part of southwestern Nigerian cuisine.",
    didYouKnow:
      "The distinctive aroma and slightly chewy texture are part of what makes Ofada rice recognisable.",
    image: recipeImages.ofada,
    time: "5 mins read",
  },

  {
    id: "tuwo-shinkafa-lore",
    dishName: "Tuwo Shinkafa",
    region: "Northern Nigeria",
    ethnicGroup: "Hausa",
    title: "A northern Nigerian staple",
    description:
      "Tuwo Shinkafa is a soft, thick rice-based swallow popular in northern Nigeria. it is commonly enjoyed with soups such as miyan kuka and miyan taushe.",
    facts: [
      "The name comes from Hausa, with 'tuwo' referring to a soft food dough and 'shinkafa' meaning rice.",
      "It is traditionally eaten by hand alongside soup.",
      "It is commonly prepared using soft, starchy rice varieties.",
    ],
    culturalSignificance:
      "Tuwo Shinkafa is a familiar staple in many Hausa households and reflects the importance of grains and communal meals in northern Nigerian food traditions.",
    didYouKnow:
      "Unlike regular steamed rice, Tuwo Shinkafa is cooked until very soft and worked into a smooth, mouldable consistency.",
    image: recipeImages.tuwo,
    time: "5 mins read",
  },

  {
    id: "banga-soup-lore",
    dishName: "Banga Soup",
    region: "Niger Delta",
    ethnicGroup: "Urhobo and Itsekiri",
    title: "The richness of the Niger Delta",
    description:
      "Banga soup is a traditional Niger Delta delicacy prepared from palm fruit extract, aromatic spices and fish or assorted meat. It is particularly associated with Urhobo and Itsekiri food traditions.",
    facts: [
      "The soup is prepared using extract from palm fruits rather than ordinary palm oil.",
      "Traditional spice blends give it its distinctive aroma and flavour.",
      "It is commonly enjoyed with starch, especially in Urhobo food culture.",
    ],
    culturalSignificance:
      "Banga soup reflects the rich food traditions of communities in the Niger Delta, where palm fruit, seafood and locally sourced ingredients play an important role in everyday cooking.",
    didYouKnow:
      "The Urhobo version is traditionally paired with a smooth, stretchy starch known as usi.",
    image: recipeImages.bangaSoup,
    time: "5 mins read",
  },
  {
    id: "jollof-rice-lore",
    dishName: "Jollof Rice",
    region: "mutiple",
    ethnicGroup: "Pan-Nigerian",
    title: "The Rice That Brings Everyone Together",
    description:
      "Jollof rice is one of West Africa's most celebrated dishes, in Nigeria, it holds a special place in the country's food culture.",
    facts: [
      "Jollof rice is enjoyed across several West African countries, including Nigeria, Ghana, Senegal, and The Gambia.",
      "Its name is commonly linked to the Wolof people and the historical Jolof Empire in the Senegambia region.",
      "Nigerian party jollof is especially loved for its smoky flavour, traditionally associated with cooking over firewood.",
      "The friendly rivalry between Nigerian and Ghanaian jollof has become a popular part of West African food culture.",
    ],
    culturalSignificance:
      "In Nigeria, jollof rice is more than just a meal. It is a familiar sight at weddings, birthdays, festivals, and family celebrations. Preparing a large pot of jollof is often part of bringing people together, and no celebration feels quite complete without it.",
    didYouKnow:
      "The smoky flavour of Nigerian party jollof is often called 'party jollof' flavour, and many people believe it comes from the rice slightly toasting at the bottom of the cooking pot.",
    image1: recipeImages.jollof,
    image2: recipeImages.jollof2,
    time: "5 mins read",
  },
];

export const recipeCategories = [
  "soups",
  "rice dishes",
  "swallows",
  "bean dishes",
  "yam dishes",
  "stews & sauces",
  "snacks",
  "drinks",
];

export const nigerianRegions = [
  "North Central",
  "North East",
  "North West",
  "South East",
  "South South",
  "South West",
  "Multiple Regions",
];
