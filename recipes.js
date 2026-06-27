// Indian Recipes Dataset for Cooking To-Do App
// All costs are estimated average retail prices in India (INR) for 2026

const RECIPE_DATA = {
  recipes: [
    {
      id: "poha",
      name: "Kanda Poha",
      category: "breakfast",
      prepTime: 10,
      cookTime: 15,
      costPerServing: 20,
      ingredients: [
        { name: "Poha (Flattened Rice)", amount: 100, unit: "g", category: "staples", estCost: 6 },
        { name: "Onion (Kanda)", amount: 1, unit: "medium", category: "vegetables", estCost: 4 },
        { name: "Potato (Aloo)", amount: 1, unit: "small", category: "vegetables", estCost: 3 },
        { name: "Peanuts", amount: 20, unit: "g", category: "staples", estCost: 3 },
        { name: "Green Chillies", amount: 2, unit: "pcs", category: "vegetables", estCost: 1 },
        { name: "Mustard Seeds & Curry Leaves", amount: 1, unit: "tsp", category: "spices", estCost: 1 },
        { name: "Oil", amount: 15, unit: "ml", category: "staples", estCost: 2 }
      ],
      instructions: [
        "Rinse poha in a colander under running water and drain fully. Set aside.",
        "Heat oil in a pan, roast peanuts until crunchy. Remove and set aside.",
        "In the same oil, add mustard seeds, curry leaves, and chopped green chillies. Sauté.",
        "Add chopped potatoes and onions. Cook until potatoes are soft.",
        "Add turmeric and salt. Mix well.",
        "Add the drained poha and peanuts. Toss gently on low heat for 3-4 minutes.",
        "Garnish with coriander and a squeeze of lemon."
      ]
    },
    {
      id: "paneer-bhurji-toast",
      name: "Paneer Bhurji & Toast",
      category: "breakfast",
      prepTime: 10,
      cookTime: 15,
      costPerServing: 55,
      ingredients: [
        { name: "Paneer (Cottage Cheese)", amount: 100, unit: "g", category: "dairy", estCost: 40 },
        { name: "Bread", amount: 4, unit: "slices", category: "staples", estCost: 6 },
        { name: "Onion", amount: 1, unit: "medium", category: "vegetables", estCost: 3 },
        { name: "Tomato", amount: 1, unit: "medium", category: "vegetables", estCost: 3 },
        { name: "Butter/Oil", amount: 15, unit: "g", category: "dairy", estCost: 2 },
        { name: "Green Chilli & Ginger", amount: 1, unit: "tsp", category: "vegetables", estCost: 1 }
      ],
      instructions: [
        "Crumble the paneer and keep aside.",
        "Heat oil/butter in a pan. Add ginger-green chilli paste and onions. Sauté until translucent.",
        "Add tomatoes and cook until soft and mushy.",
        "Add spices: turmeric, red chilli powder, garam masala, and salt. Cook for a minute.",
        "Add the crumbled paneer. Mix well and cook for 3-4 minutes on medium heat.",
        "Toast the bread slices with butter. Serve hot paneer bhurji with toasted bread."
      ]
    },
    {
      id: "aloo-paratha",
      name: "Aloo Paratha with Curd",
      category: "breakfast",
      prepTime: 15,
      cookTime: 20,
      costPerServing: 35,
      ingredients: [
        { name: "Wheat Flour (Atta)", amount: 100, unit: "g", category: "staples", estCost: 5 },
        { name: "Potato (Aloo)", amount: 2, unit: "medium", category: "vegetables", estCost: 6 },
        { name: "Curd (Dahi)", amount: 150, unit: "g", category: "dairy", estCost: 15 },
        { name: "Butter/Ghee", amount: 20, unit: "g", category: "dairy", estCost: 7 },
        { name: "Spices (Amchur, Garam Masala)", amount: 1, unit: "tsp", category: "spices", estCost: 2 }
      ],
      instructions: [
        "Boil potatoes, peel and mash them. Mix with chopped green chillies, coriander, amchur, salt, and garam masala.",
        "Knead a soft dough using wheat flour and water. Rest for 10 minutes.",
        "Roll out a small dough ball, place potato stuffing inside, seal the edges, and roll flat.",
        "Cook on a hot tawa with ghee/butter until golden brown spots appear on both sides.",
        "Serve hot with fresh curd."
      ]
    },
    {
      id: "idli-sambar",
      name: "Idli with Vegetable Sambar",
      category: "breakfast",
      prepTime: 10,
      cookTime: 25,
      costPerServing: 30,
      ingredients: [
        { name: "Idli Batter", amount: 300, unit: "ml", category: "staples", estCost: 12 },
        { name: "Toor Dal", amount: 50, unit: "g", category: "staples", estCost: 6 },
        { name: "Sambar Vegetables (Drumstick, Pumpkin, Carrot)", amount: 100, unit: "g", category: "vegetables", estCost: 8 },
        { name: "Sambar Powder & Tamarind", amount: 2, unit: "tbsp", category: "spices", estCost: 3 },
        { name: "Ghee & Mustard Seeds", amount: 10, unit: "ml", category: "dairy", estCost: 1 }
      ],
      instructions: [
        "Grease idli molds and steam the batter for 10-12 minutes.",
        "Pressure cook Toor Dal until soft. Mash it well.",
        "Boil vegetables in tamarind water along with sambar powder and salt until cooked.",
        "Add the mashed dal to the vegetables and simmer for 5 minutes.",
        "Prepare tempering: Heat ghee, add mustard seeds, curry leaves, and dry red chillies. Pour over sambar.",
        "Serve hot idlis with sambar."
      ]
    },
    {
      id: "dal-tadka-chawal",
      name: "Dal Tadka & Rice",
      category: "lunch",
      prepTime: 15,
      cookTime: 25,
      costPerServing: 35,
      ingredients: [
        { name: "Toor Dal (Pigeon Peas)", amount: 80, unit: "g", category: "staples", estCost: 10 },
        { name: "Basmati Rice", amount: 100, unit: "g", category: "staples", estCost: 10 },
        { name: "Tomato & Onion", amount: 1, unit: "each", category: "vegetables", estCost: 6 },
        { name: "Ghee", amount: 15, unit: "ml", category: "dairy", estCost: 6 },
        { name: "Garlic & Ginger", amount: 1, unit: "tbsp", category: "vegetables", estCost: 2 },
        { name: "Jeera & Red Chillies", amount: 1, unit: "tsp", category: "spices", estCost: 1 }
      ],
      instructions: [
        "Wash and soak Toor dal for 15 minutes. Cook in pressure cooker with turmeric and salt for 3 whistles.",
        "Wash and cook Basmati rice (absorption or draining method). Keep cooked rice warm.",
        "In a pan, heat ghee, add cumin seeds (jeera), crushed garlic, ginger, and red chillies. Sauté.",
        "Add onions and sauté until brown. Add tomatoes and cook until soft.",
        "Pour the cooked dal into the pan. Stir and boil for 3 minutes.",
        "Prepare final tadka: Heat a little ghee, add dry red chillies and red chilli powder. Pour over dal. Serve with rice."
      ]
    },
    {
      id: "paneer-butter-masala-roti",
      name: "Paneer Butter Masala & Roti",
      category: "lunch",
      prepTime: 15,
      cookTime: 25,
      costPerServing: 80,
      ingredients: [
        { name: "Paneer (Cottage Cheese)", amount: 150, unit: "g", category: "dairy", estCost: 60 },
        { name: "Wheat Flour (Atta)", amount: 100, unit: "g", category: "staples", estCost: 5 },
        { name: "Butter & Fresh Cream", amount: 30, unit: "g", category: "dairy", estCost: 10 },
        { name: "Onion & Tomato Paste", amount: 1.5, unit: "cup", category: "vegetables", estCost: 4 },
        { name: "Spices (Garam Masala, Kasuri Methi)", amount: 1, unit: "tbsp", category: "spices", estCost: 1 }
      ],
      instructions: [
        "Knead soft wheat dough and keep covered for 15 minutes.",
        "Heat butter in a pan. Sauté onion-ginger-garlic paste, then add tomato purée. Cook until oil separates.",
        "Add cashew paste (or cream), red chilli powder, garam masala, and sugar. Simmer.",
        "Add paneer cubes. Simmer on low heat for 5 minutes. Crush kasuri methi on top.",
        "Roll and cook flat rotis on tawa until fully puffed.",
        "Apply light butter on rotis and serve with Paneer Butter Masala."
      ]
    },
    {
      id: "rajma-chawal",
      name: "Punjabi Rajma & Chawal",
      category: "lunch",
      prepTime: 360,
      cookTime: 35,
      costPerServing: 45,
      ingredients: [
        { name: "Rajma (Red Kidney Beans)", amount: 80, unit: "g", category: "staples", estCost: 12 },
        { name: "Basmati Rice", amount: 100, unit: "g", category: "staples", estCost: 10 },
        { name: "Onion & Tomato Purée", amount: 1.5, unit: "cup", category: "vegetables", estCost: 5 },
        { name: "Oil / Ghee", amount: 20, unit: "ml", category: "staples", estCost: 3 },
        { name: "Spices (Kashmiri Mirch, Rajma Masala)", amount: 1.5, unit: "tbsp", category: "spices", estCost: 3 },
        { name: "Ginger & Garlic", amount: 1, unit: "tbsp", category: "vegetables", estCost: 2 }
      ],
      instructions: [
        "Soak Rajma in water overnight (minimum 6-8 hours).",
        "Pressure cook soaked Rajma with salt and whole spices for 5-6 whistles until soft.",
        "Heat oil in a heavy bottom pot. Add ginger-garlic paste and sauté onions until dark golden.",
        "Add tomato purée and cook until the gravy thickens and releases oil.",
        "Add rajma masala, red chilli powder, and coriander powder. Add cooked rajma with its water.",
        "Mash a few kidney beans to thicken the gravy. Simmer for 15 minutes on low heat.",
        "Serve hot with steamed Basmati Rice."
      ]
    },
    {
      id: "chicken-curry-rice",
      name: "Chicken Curry with Rice",
      category: "lunch",
      prepTime: 20,
      cookTime: 30,
      costPerServing: 90,
      ingredients: [
        { name: "Chicken", amount: 200, unit: "g", category: "meat", estCost: 50 },
        { name: "Basmati Rice", amount: 100, unit: "g", category: "staples", estCost: 10 },
        { name: "Onion & Tomato Paste", amount: 1.5, unit: "cup", category: "vegetables", estCost: 6 },
        { name: "Oil", amount: 25, unit: "ml", category: "staples", estCost: 4 },
        { name: "Spices (Chicken Masala, Turmeric)", amount: 2, unit: "tbsp", category: "spices", estCost: 3 },
        { name: "Ginger, Garlic & Chillies", amount: 1.5, unit: "tbsp", category: "vegetables", estCost: 2 }
      ],
      instructions: [
        "Clean and marinate chicken with turmeric, red chilli powder, curd, and salt for 20 minutes.",
        "Heat oil in a pan. Sauté finely chopped onions until golden-brown.",
        "Add ginger-garlic paste and chopped green chillies. Sauté for a minute.",
        "Add tomato purée and cook until oil separates from spices.",
        "Add marinated chicken. Sear on high heat for 5 minutes, then add chicken masala.",
        "Add a cup of water, cover, and cook on low-medium heat for 15-20 minutes until chicken is tender.",
        "Serve hot alongside steamed white rice."
      ]
    },
    {
      id: "bhindi-masala-roti",
      name: "Bhindi Masala & Roti",
      category: "lunch",
      prepTime: 15,
      cookTime: 15,
      costPerServing: 35,
      ingredients: [
        { name: "Bhindi (Okra)", amount: 200, unit: "g", category: "vegetables", estCost: 15 },
        { name: "Wheat Flour (Atta)", amount: 100, unit: "g", category: "staples", estCost: 5 },
        { name: "Onion", amount: 1, unit: "large", category: "vegetables", estCost: 3 },
        { name: "Oil", amount: 20, unit: "ml", category: "staples", estCost: 3 },
        { name: "Spices (Amchur, Turmeric, Coriander)", amount: 1, unit: "tbsp", category: "spices", estCost: 2 },
        { name: "Green Chilli", amount: 1, unit: "pcs", category: "vegetables", estCost: 0.5 }
      ],
      instructions: [
        "Wash and dry bhindi thoroughly. Chop into 1-inch pieces.",
        "Knead wheat flour with water, rest.",
        "Heat oil in a pan. Add cumin seeds and chopped green chillies. Add bhindi and sauté on medium heat without covering to prevent stickiness.",
        "Once bhindi is slightly cooked, add sliced onions and sauté together.",
        "Add coriander powder, turmeric, red chilli powder, dry mango powder (amchur), and salt. Cook for 5 minutes.",
        "Cook fresh rotis on the tawa. Serve hot with Bhindi Masala."
      ]
    },
    {
      id: "moong-dal-khichdi",
      name: "Moong Dal Khichdi (Light Dinner)",
      category: "dinner",
      prepTime: 10,
      cookTime: 20,
      costPerServing: 25,
      ingredients: [
        { name: "Rice", amount: 50, unit: "g", category: "staples", estCost: 4 },
        { name: "Moong Dal (Yellow Split)", amount: 50, unit: "g", category: "staples", estCost: 6 },
        { name: "Ghee", amount: 15, unit: "ml", category: "dairy", estCost: 6 },
        { name: "Onion & Tomato", amount: 1, unit: "small", category: "vegetables", estCost: 3 },
        { name: "Jeera, Hing, Turmeric", amount: 1, unit: "tsp", category: "spices", estCost: 1 }
      ],
      instructions: [
        "Wash and soak rice and dal together for 15 minutes.",
        "Heat ghee in a pressure cooker. Add cumin seeds (jeera) and asafoetida (hing).",
        "Add chopped onions and tomatoes. Sauté for 2-3 minutes.",
        "Add turmeric powder and salt.",
        "Add soaked rice, dal, and 3.5 cups of water. Close lid and pressure cook for 3-4 whistles.",
        "Serve hot with a dollop of fresh ghee."
      ]
    },
    {
      id: "egg-curry-roti",
      name: "Egg Curry & Roti",
      category: "dinner",
      prepTime: 10,
      cookTime: 20,
      costPerServing: 40,
      ingredients: [
        { name: "Eggs", amount: 2, unit: "pcs", category: "meat", estCost: 14 },
        { name: "Wheat Flour (Atta)", amount: 100, unit: "g", category: "staples", estCost: 5 },
        { name: "Onion & Tomato", amount: 1.5, unit: "cup", category: "vegetables", estCost: 5 },
        { name: "Oil", amount: 15, unit: "ml", category: "staples", estCost: 2 },
        { name: "Spices (Garam Masala, Coriander)", amount: 1, unit: "tbsp", category: "spices", estCost: 2 },
        { name: "Ginger-Garlic Paste", amount: 1, unit: "tsp", category: "vegetables", estCost: 1 }
      ],
      instructions: [
        "Hard-boil the eggs, peel them, make tiny slits, and set aside.",
        "Knead soft dough for roti and cover.",
        "Heat oil in a pan, lightly fry the boiled eggs with a pinch of turmeric and salt until golden. Remove.",
        "In the same oil, add chopped onions and ginger-garlic paste. Fry until brown.",
        "Add tomato paste, turmeric, coriander powder, chilli powder, and cook until oil separates.",
        "Add a cup of water, salt, and boiled eggs. Cover and simmer for 8 minutes. Add garam masala.",
        "Prepare rotis on the tawa and serve with the egg curry."
      ]
    },
    {
      id: "veg-pulao-raita",
      name: "Vegetable Pulao & Raita",
      category: "dinner",
      prepTime: 15,
      cookTime: 25,
      costPerServing: 45,
      ingredients: [
        { name: "Basmati Rice", amount: 100, unit: "g", category: "staples", estCost: 10 },
        { name: "Mixed Vegetables (Carrot, Beans, Peas)", amount: 150, unit: "g", category: "vegetables", estCost: 12 },
        { name: "Yogurt (Dahi)", amount: 100, unit: "g", category: "dairy", estCost: 10 },
        { name: "Ghee / Oil", amount: 15, unit: "ml", category: "dairy", estCost: 5 },
        { name: "Whole Spices (Cardamom, Cloves, Cinnamon)", amount: 1, unit: "tsp", category: "spices", estCost: 2 },
        { name: "Onion", amount: 1, unit: "medium", category: "vegetables", estCost: 3 }
      ],
      instructions: [
        "Wash and soak basmati rice for 20 minutes.",
        "Heat ghee in a pot. Add bay leaf, cardamom, cinnamon, cloves, and sliced onions. Fry onions till golden.",
        "Add ginger-garlic paste and chopped mixed vegetables. Sauté for 3 minutes.",
        "Drain rice and add to the pot. Gently mix to coat rice with ghee.",
        "Add 1.75 cups of water and salt. Bring to a boil, cover tightly, and cook on very low heat for 12-15 minutes.",
        "Whisk curd, add salt, roasted cumin powder, and grated cucumber or chopped onions to make raita.",
        "Fluff the pulao with a fork and serve hot with raita."
      ]
    },
    {
      id: "aloo-gobi-roti",
      name: "Aloo Gobi & Roti",
      category: "dinner",
      prepTime: 15,
      cookTime: 20,
      costPerServing: 35,
      ingredients: [
        { name: "Potato (Aloo)", amount: 1, unit: "large", category: "vegetables", estCost: 4 },
        { name: "Cauliflower (Gobi)", amount: 200, unit: "g", category: "vegetables", estCost: 15 },
        { name: "Wheat Flour (Atta)", amount: 100, unit: "g", category: "staples", estCost: 5 },
        { name: "Oil", amount: 15, unit: "ml", category: "staples", estCost: 2 },
        { name: "Spices (Garam Masala, Ginger, Kasuri Methi)", amount: 1, unit: "tbsp", category: "spices", estCost: 2 },
        { name: "Tomato", amount: 1, unit: "small", category: "vegetables", estCost: 2 }
      ],
      instructions: [
        "Cut potato and cauliflower into medium florets.",
        "Knead wheat dough.",
        "Heat oil in a pan, add cumin seeds, chopped ginger, and green chillies. Sauté.",
        "Add cauliflower and potatoes. Stir fry on medium heat for 5 minutes.",
        "Add turmeric, salt, red chilli powder, and coriander powder. Add chopped tomatoes. Cover and cook on low heat for 10-12 minutes until vegetables are tender.",
        "Garnish with coriander leaves and kasuri methi.",
        "Roll and cook rotis. Serve hot with dry aloo gobi."
      ]
    }
  ],

  substitutions: [
    {
      id: "paneer-tofu",
      original: "Paneer (Cottage Cheese)",
      substitute: "Tofu (Soy Curd)",
      reason: "Cheaper alternative, lactose-free, lower saturated fat. Absorbs masala well.",
      ratio: "1:1 ratio. Press tofu to remove excess water before cooking."
    },
    {
      id: "fresh-cream-malai",
      original: "Fresh Cream / Heavy Cream",
      substitute: "Homemade Malai (Milk Top-Cream) or Cashew paste",
      reason: "More economical, readily available in Indian households. Cashew paste offers a rich vegan alternative.",
      ratio: "For malai: whisk 1:1. For cashew paste: blend 5-6 soaked cashews with a little water."
    },
    {
      id: "lemon-amchur",
      original: "Fresh Lemon Juice",
      substitute: "Amchur (Dry Mango Powder)",
      reason: "Stable shelf-life. Handy when lemon prices shoot up during Indian summers.",
      ratio: "1/2 tsp of amchur powder replaces 1 tbsp of fresh lemon juice."
    },
    {
      id: "curd-lemon",
      original: "Yogurt / Curd (Dahi)",
      substitute: "Lemon juice mixed with plant milk (or raw milk + vinegar)",
      reason: "Works as an acidifier in marinades or curries when curd is unavailable.",
      ratio: "1 tbsp lemon juice per cup of milk as a replacement."
    },
    {
      id: "basmati-kolam",
      original: "Basmati Rice",
      substitute: "Kolam Rice / Sona Masuri Rice",
      reason: "Economical daily-use rice, easy to digest, and less aromatic but highly functional.",
      ratio: "1:1 ratio. Adjust water slightly as Sona Masuri requires slightly more water (1:2.25)."
    },
    {
      id: "ghee-oil",
      original: "Ghee (Clarified Butter)",
      substitute: "Mustard Oil / Refined Sunflower Oil",
      reason: "Lower budget choice, heart-healthy fats. Mustard oil adds a rustic aroma to north Indian curries.",
      ratio: "1:1 ratio. Heat mustard oil until smoking point before cooking to remove raw pungency."
    },
    {
      id: "tomato-tamarind",
      original: "Tomatoes (Tamatar)",
      substitute: "Tamarind Pulp (Imli) or Curd (Dahi)",
      reason: "Provides the necessary tanginess and body to curries when tomato prices surge.",
      ratio: "1 tbsp tamarind paste or 2 tbsp beaten curd per tomato."
    },
    {
      id: "garlic-hing",
      original: "Garlic (Lahsuni)",
      substitute: "Asafoetida (Hing)",
      reason: "Imparts a savory, allium-like depth. Ideal for sattvic cooking or when garlic is not preferred.",
      ratio: "A pinch of Hing (1/8 tsp) replaces 2-3 cloves of garlic in tempering."
    }
  ]
};

// Export to window object for ease of vanilla JS consumption
window.RECIPE_DATA = RECIPE_DATA;
