import recipeImages from "./recipeImages";

import profile from "@/assets/images/profile.jpg";
import regions from "./regions";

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
    region: ["South East", "South South", "South West"],
    mealType: "Breakfast",
    saved: true,
    dietaryTags: ["Contains Meat", "Seafood", "Dairy-Free", "Gluten-Free"],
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
    region: [
      "North Central",
      "North East",
      "North West",
      "South East",
      "South South",
      "South West",
    ],
    saved: true,
    mealType: "Lunch",
    dietaryTags: ["Contains Meat", "Dairy-Free", "Gluten-Free"],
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
    mealType: "Dinner",
    category: "soups",
    region: "South East",
    saved: false,
    dietaryTags: ["Contains Meat", "Seafood", "Dairy-Free", "Gluten-Free"],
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
    mealType: "Dinner",
    saved: false,
    region: "South West",
    dietaryTags: ["Contains Meat", "Seafood", "Dairy-Free", "Gluten-Free"],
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
    mealType: "Lunch",
    region: "South West",
    dietaryTags: [
      "Contains Meat",
      "Contains Eggs",
      "Dairy-Free",
      "Gluten-Free",
    ],
    saved: false,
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
    mealType: "Breakfast",
    region: "South West",
    saved: false,
    dietaryTags: ["Vegetarian", "Vegan", "Dairy-Free", "Gluten-Free"],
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
    mealType: "Breakfast",
    region: "South West",
    saved: true,
    dietaryTags: ["Seafood", "Contains Eggs", "Dairy-Free", "Gluten-Free"],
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
    mealType: "Dinner",
    region: "South South",
    saved: false,
    dietaryTags: ["Seafood", "Dairy-Free", "Gluten-Free"],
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
    mealType: "Dinner",
    region: "North West",
    saved: true,
    dietaryTags: ["Vegetarian", "Vegan", "Dairy-Free", "Gluten-Free"],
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
    category: "tuber dishes",
    mealType: "Lunch",
    region: "South West",
    saved: false,
    dietaryTags: ["Seafood", "Dairy-Free", "Gluten-Free"],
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
  {
    id: "eba",
    name: "Eba (Garri)",
    description:
      "A popular Nigerian swallow made from processed cassava granules mixed with hot water. Eba is a staple enjoyed with different Nigerian soups.",
    prepTime: "10 mins",
    servingSize: "2 servings",
    image: recipeImages.eba,
    category: "swallows",
    mealType: "Lunch",
    region: [
      "North Central",
      "North East",
      "North West",
      "South East",
      "South South",
      "South West",
    ],
    saved: true,
    dietaryTags: ["Vegetarian", "Vegan", "Dairy-Free", "Gluten-Free"],
    ingredients: [
      { id: "garri", name: "White garri", quantity: "2 cups" },
      { id: "water", name: "Hot water", quantity: "2 cups" },
    ],
    Preparation: [
      { id: "1", name: "Bring water to a boil." },
      { id: "2", name: "Pour the garri into a clean bowl." },
      { id: "3", name: "Gradually add hot water while stirring." },
      { id: "4", name: "Mix thoroughly until smooth and firm." },
      {
        id: "5",
        name: "Mould into portions and serve with your preferred Nigerian soup.",
      },
    ],
  },

  {
    id: "amala",
    name: "Amala",
    description:
      "A traditional Yoruba swallow made from yam flour, known for its smooth texture and deep brown colour. It is commonly enjoyed with ewedu, gbegiri and assorted stew.",
    prepTime: "15 mins",
    servingSize: "3 servings",
    image: recipeImages.amala,
    category: "swallows",
    mealType: "Lunch",
    region: "South West",
    saved: false,
    dietaryTags: ["Vegetarian", "Vegan", "Dairy-Free", "Gluten-Free"],
    ingredients: [
      { id: "yam-flour", name: "Yam flour (Elubo)", quantity: "2 cups" },
      { id: "water", name: "Water", quantity: "3 cups" },
    ],
    Preparation: [
      { id: "1", name: "Bring water to a boil in a pot." },
      {
        id: "2",
        name: "Reserve a little hot water and gradually add yam flour.",
      },
      { id: "3", name: "Stir continuously with a wooden spoon." },
      { id: "4", name: "Add reserved water if the mixture becomes too thick." },
      { id: "5", name: "Continue stirring until smooth and stretchy." },
      { id: "6", name: "Cover and allow to steam briefly." },
      {
        id: "7",
        name: "Serve warm with ewedu, gbegiri or your preferred soup.",
      },
    ],
  },

  // =========================
  // DRINKS
  // =========================
  {
    id: "zobo",
    name: "Zobo Drink",
    description:
      "A refreshing Nigerian hibiscus drink prepared with dried hibiscus petals, pineapple, ginger and aromatic spices. It is enjoyed chilled across the country.",
    prepTime: "40 mins",
    servingSize: "6 servings",
    image: recipeImages.zobo,
    category: "drinks",
    mealType: "Drinks",
    region: [
      "North Central",
      "North East",
      "North West",
      "South East",
      "South South",
      "South West",
    ],
    saved: false,
    dietaryTags: ["Vegetarian", "Vegan", "Dairy-Free", "Gluten-Free"],
    ingredients: [
      { id: "hibiscus", name: "Dried hibiscus leaves", quantity: "2 cups" },
      { id: "pineapple", name: "Pineapple", quantity: "1 medium" },
      { id: "ginger", name: "Fresh ginger", quantity: "1 medium piece" },
      { id: "cloves", name: "Cloves", quantity: "1 tsp" },
      { id: "water", name: "Water", quantity: "8 cups" },
      { id: "sugar", name: "Sugar", quantity: "To taste" },
    ],
    Preparation: [
      { id: "1", name: "Wash the dried hibiscus leaves thoroughly." },
      { id: "2", name: "Peel and cut the pineapple and ginger." },
      {
        id: "3",
        name: "Add hibiscus leaves, ginger, cloves and pineapple peel to a pot.",
      },
      { id: "4", name: "Add water and bring to a boil." },
      { id: "5", name: "Simmer for about 30 minutes." },
      { id: "6", name: "Allow to cool and strain into a clean container." },
      { id: "7", name: "Add pineapple juice and sugar to taste." },
      { id: "8", name: "Refrigerate and serve chilled." },
    ],
  },

  {
    id: "kunun-aya",
    name: "Kunun Aya",
    description:
      "A creamy and naturally refreshing Northern Nigerian drink made from tiger nuts. It is blended with dates and coconut for a rich, mildly sweet flavour.",
    prepTime: "20 mins",
    servingSize: "4 servings",
    image: recipeImages.kununAya,
    category: "drinks",
    mealType: "Drinks",
    saved: false,
    region: ["North Central", "North East", "North West"],
    dietaryTags: ["Vegetarian", "Vegan", "Dairy-Free", "Gluten-Free"],
    ingredients: [
      { id: "tiger-nuts", name: "Tiger nuts", quantity: "2 cups" },
      { id: "dates", name: "Pitted dates", quantity: "1 cup" },
      { id: "coconut", name: "Fresh coconut", quantity: "½ medium" },
      { id: "ginger", name: "Fresh ginger", quantity: "1 small piece" },
      { id: "water", name: "Water", quantity: "4 cups" },
    ],
    Preparation: [
      { id: "1", name: "Wash the tiger nuts thoroughly." },
      {
        id: "2",
        name: "Soak the tiger nuts until soft, preferably overnight.",
      },
      { id: "3", name: "Remove the seeds from the dates." },
      { id: "4", name: "Break the coconut into small pieces." },
      {
        id: "5",
        name: "Blend tiger nuts, dates, coconut and ginger with water.",
      },
      { id: "6", name: "Strain using a fine sieve or muslin cloth." },
      { id: "7", name: "Refrigerate and serve chilled." },
    ],
  },

  // =========================
  // SNACKS
  // =========================
  {
    id: "puff-puff",
    name: "Puff Puff",
    description:
      "A beloved Nigerian street snack made from lightly sweetened fermented dough and deep-fried until golden brown on the outside and soft on the inside.",
    prepTime: "1 hr 30 mins",
    servingSize: "6 servings",
    image: recipeImages.puffPuff,
    category: "snacks",
    mealType: "Snacks",
    region: [
      "North Central",
      "North East",
      "North West",
      "South East",
      "South South",
      "South West",
    ],
    saved: false,
    dietaryTags: ["Vegetarian", "Vegan", "Dairy-Free"],
    ingredients: [
      { id: "flour", name: "All-purpose flour", quantity: "3 cups" },
      { id: "yeast", name: "Active dry yeast", quantity: "2 tsp" },
      { id: "sugar", name: "Sugar", quantity: "½ cup" },
      { id: "salt", name: "Salt", quantity: "½ tsp" },
      { id: "nutmeg", name: "Ground nutmeg", quantity: "½ tsp" },
      { id: "water", name: "Warm water", quantity: "1½ cups" },
      { id: "oil", name: "Vegetable oil", quantity: "For frying" },
    ],
    Preparation: [
      {
        id: "1",
        name: "Combine flour, yeast, sugar, salt and nutmeg in a bowl.",
      },
      {
        id: "2",
        name: "Gradually add warm water and mix into a thick batter.",
      },
      {
        id: "3",
        name: "Cover and leave in a warm place for about an hour until risen.",
      },
      { id: "4", name: "Heat vegetable oil in a deep pot." },
      { id: "5", name: "Scoop small portions of batter into the hot oil." },
      { id: "6", name: "Fry until golden brown, turning occasionally." },
      { id: "7", name: "Remove and drain excess oil." },
      { id: "8", name: "Serve warm." },
    ],
  },

  {
    id: "chin-chin",
    name: "Chin Chin",
    description:
      "A crunchy Nigerian fried pastry snack made from flour, butter, milk and sugar. It is commonly prepared for celebrations and enjoyed as an everyday treat.",
    prepTime: "45 mins",
    servingSize: "8 servings",
    image: recipeImages.chinChin,
    category: "snacks",
    mealType: "Snacks",
    region: [
      "North Central",
      "North East",
      "North West",
      "South East",
      "South South",
      "South West",
    ],
    saved: false,
    dietaryTags: ["Vegetarian", "Contains Eggs", "Contains Dairy"],
    ingredients: [
      { id: "flour", name: "All-purpose flour", quantity: "4 cups" },
      { id: "sugar", name: "Sugar", quantity: "½ cup" },
      { id: "butter", name: "Butter", quantity: "½ cup" },
      { id: "milk", name: "Liquid milk", quantity: "½ cup" },
      { id: "eggs", name: "Eggs", quantity: "2" },
      { id: "nutmeg", name: "Ground nutmeg", quantity: "½ tsp" },
      { id: "baking-powder", name: "Baking powder", quantity: "1 tsp" },
      { id: "oil", name: "Vegetable oil", quantity: "For frying" },
    ],
    Preparation: [
      { id: "1", name: "Combine flour, sugar, nutmeg and baking powder." },
      { id: "2", name: "Rub butter into the flour mixture until crumbly." },
      { id: "3", name: "Add eggs and milk and mix into a firm dough." },
      { id: "4", name: "Roll out the dough on a lightly floured surface." },
      { id: "5", name: "Cut into small cubes or desired shapes." },
      { id: "6", name: "Heat oil over medium heat." },
      { id: "7", name: "Fry the pieces in batches until golden brown." },
      { id: "8", name: "Drain and allow to cool before serving." },
    ],
  },

  // =========================
  // STEWS & SAUCES
  // =========================
  {
    id: "ayamase-stew",
    name: "Ayamase (Ofada Stew)",
    description:
      "A rich and spicy Yoruba delicacy prepared with green peppers, assorted meats, locust beans and palm oil. Traditionally served with local Ofada rice.",
    prepTime: "1 hr",
    servingSize: "5 servings",
    image: recipeImages.ayamase,
    category: "stews & sauces",
    mealType: "Lunch",
    region: "South West",
    dietaryTags: [
      "Contains Meat",
      "Contains Eggs",
      "Dairy-Free",
      "Gluten-Free",
    ],
    saved: false,
    ingredients: [
      { id: "green-pepper", name: "Green bell peppers", quantity: "6" },
      {
        id: "scotch-bonnet",
        name: "Green scotch bonnet peppers",
        quantity: "4",
      },
      { id: "onion", name: "Onions", quantity: "2" },
      { id: "palm-oil", name: "Palm oil", quantity: "1 cup" },
      { id: "assorted-meat", name: "Assorted meat", quantity: "500g" },
      { id: "locust-beans", name: "Iru (locust beans)", quantity: "2 tbsp" },
      { id: "eggs", name: "Boiled eggs", quantity: "4" },
      { id: "seasoning", name: "Seasoning cubes", quantity: "2" },
      { id: "salt", name: "Salt", quantity: "To taste" },
    ],
    Preparation: [
      {
        id: "1",
        name: "Wash and blend the green peppers and onions coarsely.",
      },
      {
        id: "2",
        name: "Boil the assorted meat with seasoning and salt until tender.",
      },
      {
        id: "3",
        name: "Heat the palm oil until it bleaches, then allow it to cool slightly.",
      },
      { id: "4", name: "Add the blended pepper mixture and cook thoroughly." },
      { id: "5", name: "Add locust beans and stir." },
      { id: "6", name: "Add the cooked assorted meat and some meat stock." },
      {
        id: "7",
        name: "Season to taste and simmer until the oil rises to the top.",
      },
      { id: "8", name: "Add boiled eggs and serve with Ofada rice." },
    ],
  },

  {
    id: "nigerian-tomato-stew",
    name: "Nigerian Tomato Stew",
    description:
      "A staple Nigerian stew made with blended tomatoes, peppers and onions, slowly cooked in vegetable oil with traditional seasonings. It pairs beautifully with rice, yam and other staples.",
    prepTime: "50 mins",
    servingSize: "6 servings",
    image: recipeImages.tomatoStew,
    category: "stews & sauces",
    mealType: "Dinner",
    region: [
      "North Central",
      "North East",
      "North West",
      "South East",
      "South South",
      "South West",
    ],
    saved: false,
    dietaryTags: ["Vegetarian", "Vegan", "Dairy-Free", "Gluten-Free"],
    ingredients: [
      { id: "tomatoes", name: "Fresh tomatoes", quantity: "8 medium" },
      { id: "red-pepper", name: "Red bell peppers", quantity: "3" },
      { id: "scotch-bonnet", name: "Scotch bonnet peppers", quantity: "2" },
      { id: "onion", name: "Onions", quantity: "2" },
      { id: "tomato-paste", name: "Tomato paste", quantity: "3 tbsp" },
      { id: "vegetable-oil", name: "Vegetable oil", quantity: "½ cup" },
      { id: "seasoning", name: "Seasoning cubes", quantity: "2" },
      { id: "curry", name: "Curry powder", quantity: "1 tsp" },
      { id: "thyme", name: "Dried thyme", quantity: "1 tsp" },
      { id: "salt", name: "Salt", quantity: "To taste" },
    ],
    Preparation: [
      { id: "1", name: "Wash and blend the tomatoes, peppers and onions." },
      {
        id: "2",
        name: "Boil the blended mixture until some of the water evaporates.",
      },
      { id: "3", name: "Heat vegetable oil in a pot." },
      { id: "4", name: "Add tomato paste and fry briefly." },
      { id: "5", name: "Pour in the reduced pepper mixture." },
      { id: "6", name: "Add curry, thyme, seasoning cubes and salt." },
      {
        id: "7",
        name: "Cook on medium heat, stirring occasionally, until the stew thickens and the oil separates.",
      },
      {
        id: "8",
        name: "Serve with rice, yam or your preferred accompaniment.",
      },
    ],
  },

  // =========================
  // GRILLS & ROAST
  // =========================
  {
    id: "nigerian-suya",
    name: "Nigerian Beef Suya",
    description:
      "A popular Northern Nigerian street food made with thin slices of beef coated in spicy yaji seasoning and grilled until smoky and tender. Often served with fresh onions and tomatoes.",
    prepTime: "45 mins",
    servingSize: "4 servings",
    image: recipeImages.suya,
    category: "grills & roast",
    mealType: "Snacks",
    region: ["North Central", "North East", "North West"],
    dietaryTags: ["Contains Meat", "Contains Groundnuts", "Dairy-Free"],
    saved: true,
    ingredients: [
      { id: "beef", name: "Beef", quantity: "500g" },
      { id: "yaji", name: "Suya spice (Yaji)", quantity: "4 tbsp" },
      { id: "groundnut-oil", name: "Groundnut oil", quantity: "2 tbsp" },
      { id: "onion", name: "Onion", quantity: "1 large" },
      { id: "tomatoes", name: "Fresh tomatoes", quantity: "2" },
      { id: "salt", name: "Salt", quantity: "To taste" },
    ],
    Preparation: [
      { id: "1", name: "Slice the beef into thin strips." },
      { id: "2", name: "Mix the suya spice with groundnut oil." },
      {
        id: "3",
        name: "Coat the beef slices thoroughly with the spice mixture.",
      },
      { id: "4", name: "Thread the beef onto skewers." },
      { id: "5", name: "Allow to marinate for at least 30 minutes." },
      {
        id: "6",
        name: "Grill over medium heat, turning occasionally until cooked through.",
      },
      { id: "7", name: "Sprinkle with additional yaji if desired." },
      { id: "8", name: "Serve with sliced onions and tomatoes." },
    ],
  },

  {
    id: "nigerian-grilled-fish",
    name: "Nigerian Grilled Fish",
    description:
      "A flavourful Nigerian grilled fish dish marinated in a spicy blend of peppers, garlic, ginger and traditional seasonings. Grilled until tender with a smoky, lightly charred finish.",
    prepTime: "50 mins",
    servingSize: "3 servings",
    image: recipeImages.grilledFish,
    category: "grills & roast",
    mealType: "Dinner",
    region: "South South",
    dietaryTags: ["Seafood", "Dairy-Free", "Gluten-Free"],
    saved: false,
    ingredients: [
      { id: "tilapia", name: "Whole tilapia fish", quantity: "1 large" },
      { id: "red-pepper", name: "Red bell pepper", quantity: "2" },
      { id: "scotch-bonnet", name: "Scotch bonnet pepper", quantity: "2" },
      { id: "onion", name: "Onion", quantity: "1" },
      { id: "garlic", name: "Garlic cloves", quantity: "3" },
      { id: "ginger", name: "Fresh ginger", quantity: "1 small piece" },
      { id: "lemon", name: "Lemon juice", quantity: "2 tbsp" },
      { id: "vegetable-oil", name: "Vegetable oil", quantity: "3 tbsp" },
      { id: "seasoning", name: "Seasoning cubes", quantity: "2" },
      { id: "salt", name: "Salt", quantity: "To taste" },
    ],
    Preparation: [
      { id: "1", name: "Clean the fish and make diagonal cuts on both sides." },
      { id: "2", name: "Blend the peppers, onion, garlic and ginger." },
      {
        id: "3",
        name: "Mix the blended mixture with oil, lemon juice and seasonings.",
      },
      {
        id: "4",
        name: "Rub the marinade all over the fish, including inside the cuts.",
      },
      { id: "5", name: "Allow to marinate for at least 30 minutes." },
      { id: "6", name: "Place the fish on a grill or in a preheated oven." },
      {
        id: "7",
        name: "Grill, turning carefully, until the fish is cooked through and lightly charred.",
      },
      {
        id: "8",
        name: "Serve hot with sliced onions, vegetables or fried plantain.",
      },
    ],
  },
];

export const quickLore = [
  {
    id: "oha-soup-lore",
    dishName: "Oha Soup",
    region: "South East",
    ethnicGroup: "Igbo",
    title: "A taste of Igbo tradition",
    description:
      "Oha soup, also known as ora soup, is a traditional Igbo delicacy popular in southeastern Nigeria.",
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
    region: "South West",
    ethnicGroup: "Yoruba",
    title: "The pride of local rice",
    description:
      "Ofada rice is a locally grown, unpolished rice variety associated with southwestern Nigeria.",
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
    region: ["North Central", "North East", "North West"],
    ethnicGroup: "Hausa",
    title: "A northern Nigerian staple",
    description:
      "Tuwo Shinkafa is a soft rice-based swallow popular across northern Nigeria, usually served with traditional soups.",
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
    region: "South South",
    ethnicGroup: "Urhobo and Itsekiri",
    title: "The richness of the Niger Delta",
    description:
      "Banga soup is a rich Niger Delta delicacy made from palm fruit extract, spices and fish or meat.",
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
    region: [
      "North Central",
      "North East",
      "North West",
      "South East",
      "South South",
      "South West",
    ],
    ethnicGroup: "Pan-Nigerian",
    title: "The Rice That Brings Everyone Together",

    description:
      "Jollof rice is a beloved West African dish that holds a special place in Nigerian food culture.",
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

export const regionsDetials = [
  {
    name: "South South",
    id: "southSouth",
    image: regions.southSouth,
    states: ["Akwa Ibom", "Bayelsa", "Cross River", "Delta", "Edo", "Rivers"],
    description:
      "Known for its rich seafood dishes, fresh palm oil soups, and coastal flavours.",
  },
  {
    name: "South East",
    id: "southEast",
    image: regions.southEast,
    states: ["Abia", "Anambra", "Ebonyi", "Enugu", "Imo"],
    description:
      "Celebrated for hearty soups, traditional swallows, and rich local flavours.",
  },
  {
    name: "South West",
    id: "southWest",
    image: regions.southWest,
    states: ["Ekiti", "Lagos", "Ogun", "Ondo", "Osun", "Oyo"],
    description:
      "Famous for bold flavours, pepper-rich stews, and delicious rice dishes.",
  },
  {
    name: "North East",
    id: "northEast",
    image: regions.northEast,
    states: ["Adamawa", "Bauchi", "Borno", "Gombe", "Taraba", "Yobe"],
    description:
      "Known for its traditional grains, millet-based meals, and flavourful soups.",
  },
  {
    name: "North West",
    id: "northWest",
    image: regions.northWest,
    states: [
      "Jigawa",
      "Kaduna",
      "Kano",
      "Katsina",
      "Kebbi",
      "Sokoto",
      "Zamfara",
    ],
    description:
      "Recognised for its rich Hausa-Fulani food traditions, aromatic rice dishes, and hearty soups. ",
  },
  {
    name: "North Central",
    id: "northCentral",
    image: regions.northCentral,
    states: ["Benue", "Kogi", "Kwara", "Nasarawa", "Niger", "Plateau", " FCT"],
    description:
      "A blend of diverse food traditions featuring yam, grains, vegetables, and local soups. ",
  },
];

export const contributor = {
  id: "2",
  name: "Amaka Ibala",
  role: "Food Storyteller",
  image: require("../assets/images/contributor.jpg"),
  bio: "Exploring and sharing Nigerian recipes, food traditions and the stories behind them.",
  about:
    "Amaka is a food lover and home cook passionate about preserving and sharing Nigerian food culture. She creates easy-to-follow recipes, explores regional dishes, and tells the stories that keep our food traditions alive.",
  specialties: "Rice dishes, soups, traditional classics",
  interests: "Food history, seasonal ingredients, family recipes",
  quote:
    "Good food connects us — to our families, our regions, and our shared history.",
};

export const initialComments = [
  {
    id: "1",
    name: "Adaeze",
    date: "2 days ago",
    comment:
      "This recipe is amazing! I added a bit more pepper and it turned out so well.",
    likes: 24,
  },
  {
    id: "2",
    name: "Tunde",
    date: "3 days ago",
    comment: "Simple and delicious. Perfect for family meals!",
    likes: 18,
  },
  {
    id: "3",
    name: "Ifeyinwa",
    date: "4 days ago",
    comment:
      "Tried this last weekend and everyone loved it. Thanks for sharing!",
    likes: 12,
  },
  {
    id: "4",
    name: "Chinedu",
    date: "5 days ago",
    comment: "A classic! Never gets old.",
    likes: 9,
  },
  {
    id: "5",
    name: "Ngozi",
    date: "6 days ago",
    comment: "Can this be made with brown rice too?",
    likes: 7,
  },
  {
    id: "6",
    name: "Chika",
    date: "1 week ago",
    comment: "My family enjoyed this so much. Definitely making it again.",
    likes: 15,
  },
  {
    id: "7",
    name: "Emeka",
    date: "1 week ago",
    comment: "The instructions were very easy to follow.",
    likes: 6,
  },
  {
    id: "8",
    name: "Amara",
    date: "2 weeks ago",
    comment: "I love how detailed this recipe is!",
    likes: 11,
  },
  {
    id: "9",
    name: "David",
    date: "2 weeks ago",
    comment: "Added some smoked fish and it was fantastic.",
    likes: 8,
  },
  {
    id: "10",
    name: "Bisi",
    date: "3 weeks ago",
    comment: "This has become one of my favourite recipes.",
    likes: 14,
  },
];
