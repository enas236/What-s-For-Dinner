var recipes = [
  {
    name: "Vegetable Curry",
    warning:true,
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19",
    description: "Hearty vegetarian curry with coconut milk",
    difficulty: "Easy",
    category: "Asian",
    rating: "4.6",
    reviews: "(289 reviews)",
    prepTime: "20 min",
    cookTime: "30 min",
    servings: "4 people",
    ingredients: [
      "2 potatoes, cubed",
      "1 cauliflower, florets",
      "2 carrots, sliced",
      "1 can chickpeas",
      "400ml coconut milk",
      "3 tablespoons curry powder",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "Fresh spinach"
    ],
    instructions: [
      "Chop all vegetables.",
      "Sauté onion and garlic.",
      "Add vegetables and curry powder.",
      "Pour coconut milk and simmer.",
      "Add spinach at the end and serve hot."
    ],
    nutrition: {
     calories: "650  kcal",
      protein: "32g",
      Carbohydrates: "42g",
      fat: "35g",
      Fiber:"2g",
      Sodium: "920mg"
    },
    tips: [
      "Use fresh coconut milk for better flavor.",
      "Add chili if you like spicy food.",
      "Serve with rice."
    ]
  },

  {
    name: "Classic Beef Burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
    description: "Juicy grilled beef burger with cheese",
    difficulty: "Easy",
    category: "American",
    rating: "4.8",
    reviews: "(421 reviews)",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "4 people",
    ingredients: [
      "500g ground beef",
      "Burger buns",
      "Slices cheddar cheese",
      "Lettuce leaves",
      "Tomato slices",
      "Red onion, sliced",
      "Pickles",
      "Burger sauce"
    ],
    instructions: [
      "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
      "Season patties generously with salt and pepper on both sides.",
      "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
      "Add cheese slices in the last minute of cooking and cover to melt.",
      "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce."
    ],
    nutrition: {
      calories: "650  kcal",
      protein: "32g",
      Carbohydrates: "42g",
      fat: "35g",
      Fiber:"2g",
      Sodium: "920mg"

    },
    tips: [
      "Don't press down on burgers while cooking - keeps them juicy",
      "Make indent in center to prevent burger from puffing up",
      "Let patties rest for 2-3 minutes before serving",
      " Toast buns for better texture and flavor"
    ]
  },

  {
    name: "Creamy Pasta",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9",
    description: "Creamy pasta with parmesan cheese",
    difficulty: "Easy",
    category: "Italian",
    rating: "4.7",
    reviews: "(320 reviews)",
    prepTime: "10 min",
    cookTime: "25 min",
    servings: "3 people",
    ingredients: [
      "Pasta",
      "Cream",
      "Parmesan cheese",
      "Garlic",
      "Butter"
    ],
    instructions: [
      "Boil pasta until al dente.",
      "Melt butter and cook garlic.",
      "Add cream and parmesan.",
      "Mix pasta with sauce.",
      "Serve warm."
    ],
    nutrition: {
     calories: "650  kcal",
      protein: "32g",
      Carbohydrates: "42g",
      fat: "35g",
      Fiber:"2g",
      Sodium: "920mg"
    },
    tips: [
      "Save some pasta water.",
      "Add parmesan slowly.",
      "Serve immediately."
    ]
  },
  {
    name: "Chicken Stir-Fry",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b",
    description: "Quick and healthy stir-fry with colorful vegetables",
    difficulty: "Easy",
    category: "Asian",
    rating: "4.5",
    reviews: "(324 reviews)",
    prepTime: "15 min",
    cookTime: "15 min",
    servings: "4 people",
    ingredients: [
      "500g chicken breast, sliced",
      "2 bell peppers, sliced",
      "1 broccoli head, florets",
      "2 carrots, julienned",
      "3 tablespoons soy sauce",
      "2 tablespoons oyster sauce",
      "1 tablespoon sesame oil",
      "2 cloves garlic, minced",
      "Fresh ginger, grated"
    ],
    instructions: [
      "Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
      "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside",
      "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
      "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
      "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
      "Serve immediately over steamed rice or noodles."
    ],
    nutrition: {
      calories: "320 kcal",
      protein: "34g",
      Carbohydrates: "18g",
      Fiber: "5g",
      fat: "12g",
      Sodium: "840mg",

    },
    tips: [
      "Cut all ingredients before starting to cook",
      "Keep heat high for authentic stir-fry texture",
      "Don't overcrowd the wok or vegetables will steam",
      "Add cashews or peanuts for extra crunch",
    ]
  },
  {
    name: "Chicken Tikka Masala",
    warning: true,
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
    description: "Rich and creamy Indian curry with tender chicken pieces",
    difficulty: "Intermediate",
    category: "Asian",
    rating: "4.7",
    reviews: "(389 reviews)",
    prepTime: "20 min",
    cookTime: "30 min",
    servings: "4 people",
    ingredients: [
      "600g chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tablespoons tikka masala paste",
      "400ml coconut cream",
      "1 onion, diced",
      "4 cloves garlic, minced",
      "2 tablespoons ginger, grated",
      "400g canned tomatoes",
      "Fresh cilantro for garnish"
    ],
     instructions: [
      "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
      "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
      "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
      "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
      "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
      "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice.",
],
    nutrition: {
      calories: "450 kcal",
      protein: "38g",
      Carbohydrates: "24g",
      Fiber: "4g",
      fat: "22g",
      Sodium: "760mg",

    },
    tips: [
      "Marinate chicken overnight for deeper flavor",
      "Use full-fat coconut cream for richest sauce",
      "Adjust spice level by varying the tikka paste amount",
      "Serve with naan bread and basmati rice",
    ]
  },
  {
    name: "Lasagna Bolognese",
    warning: true,
    image: "https://images.unsplash.com/photo-1619895092538-128341789043",
    description: "Layered Italian pasta with rich meat sauce and béchamel",
    difficulty: "Intermediate",
    category: "Italian",
    rating: "4.9",
    reviews: "(478 reviews)",
    prepTime: "30 min",
    cookTime: "90 min",
    servings: "4 people",
    ingredients: [
      "12 lasagna sheets",
      "500g ground beef",
      "400g canned tomatoes",
      "1 onion, diced",
      "2 carrots, diced",
      "500ml béchamel sauce",
      "200g mozzarella, grated",
      "100g parmesan cheese",
      "Fresh basil"
    ],
  instructions: [
   " Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.",

   "Cook lasagna sheets according to package directions. Drain and set aside.",
  "Preheat oven to 180°C (350°F).",
  "In a baking dish, layer meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.",
  "Top final layer with béchamel, mozzarella, and parmesan cheese.",
  "Bake for 45 minutes until golden and bubbly.",
  ],
   nutrition: {
      calories: " 680 kcal",
      protein: "42g",
      Carbohydrates: "58g",
      Fiber: "28g",
      fat: "6g",
      Sodium: "920mg",

    },
    tips: [
      "Make bolognese sauce a day ahead for better flavor",
      "Don't skip the resting time after baking",
      "Use fresh pasta sheets for best texture",
      "Freeze leftovers in individual portions",
    ]
    
  },
  {
  name: "BBQ Pulled Pork",
  warning: true,
  image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd",
  description: "Slow-cooked tender pork in smoky barbecue sauce",
  difficulty: "Easy",
  category: "American",
  rating: "4.7",
  reviews: "(412 reviews)",
  prepTime: "15 min",
  cookTime: "240 min",
  servings: "4 people",

  ingredients: [
    "1kg pork shoulder",
    "1 cup BBQ sauce",
    "1/2 cup apple cider vinegar",
    "2 tablespoons brown sugar",
    "1 tablespoon paprika",
    "1 tablespoon garlic powder",
    "Burger buns",
    "Coleslaw for serving"
  ],

  instructions: [
    "Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.",
    "Place pork in slow cooker with apple cider vinegar and 1/2 cup water.",
    "Cook on low for 8 hours or high for 4 hours until meat is very tender.",
    "Remove pork and shred with two forks. Discard excess fat.",
    "Cook on low heat for 4 hours until tender.",
    "Return shredded pork to slow cooker, mix with BBQ sauce.",
    "Serve on toasted buns with coleslaw on top."
  ],

  nutrition: {
    calories: "620 kcal",
    protein: "48g",
    Carbohydrates: "52g",
    Fiber: "3g",
    fat: "22g",
    Sodium: "1180mg"
  },

  tips: [
    "Use pork shoulder for best results - it stays moist",
    "Let pork rest before shredding for juicier meat",
    "Make your own BBQ sauce for better flavor",
    "Leftovers freeze well for up to 3 months"
  ]
},
{
  name: "French Onion Soup",
  warning: true,
  image: "https://images.unsplash.com/photo-1547592180-85f173990554",
  description: "Rich beef broth with caramelized onions and melted cheese",
  difficulty: "Intermediate",
  category: "Mediterranean",
  rating: "4.7",
  reviews: "(267 reviews)",
  prepTime: "15 min",
  cookTime: "60 min",
  servings: "4 people",

  ingredients: [
    "4 large onions, thinly sliced",
    "4 tablespoons butter",
    "1 liter beef broth",
    "1/2 cup white wine",
    "2 bay leaves",
    "Fresh thyme",
    "Baguette slices",
    "200g Gruyère cheese, grated"
  ],

  instructions: [
    "Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring occasionally until caramelized.",
    "Add white wine and deglaze the pot, scraping up brown bits.",
    "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.",
    "Meanwhile, toast baguette slices until golden.",
    "Ladle soup into oven-safe bowls. Top with toasted bread and cheese.",
    "Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot.",
  
  ],

  nutrition: {
    calories: "380 kcal",
    protein: "18g",
    Carbohydrates: "36g",
    Fiber: "4g",
    fat: "18g",
    Sodium: "980mg"
  },

  tips: [
    "Patience is key - don't rush the onion caramelization.",
    "Use good quality beef broth for best flavor",
    "Gruyère can be substituted with Swiss cheese",
    "Watch carefully when broiling to avoid burning"
  ]
},
  {
  name: "Honey Garlic Salmon",

  image:
    "https://images.unsplash.com/photo-1467003909585-2f8a72700288",

  description:
    "Pan-seared salmon with a sweet and savory glaze",

  difficulty: "Easy",

  category: "Seafood",

  rating: "4.9",

  reviews: "(187 reviews)",

  prepTime: "10 min",

  cookTime: "15 min",

  servings: "2 people",

  ingredients: [
    "2 salmon fillets (6oz each)",
    "3 tablespoons honey",
    "2 tablespoons soy sauce",
    "4 cloves garlic, minced",
    "1 tablespoon olive oil",
    "1 teaspoon fresh ginger, grated",
    "Sesame seeds for garnish",
    "Green onions, sliced"
  ],

  instructions: [
    "Pat salmon fillets dry with paper towels. Season with salt and pepper.",
    "In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.",
    "Heat olive oil in a large skillet over medium-high heat.",
    "Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden.",
    "Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes.",
    "Garnish with sesame seeds and sliced green onions. Serve with steamed vegetables or rice.",
  ],

  nutrition: {
    calories: "380 kcal",
    protein: "35g",
    Carbohydrates: "28g",
    fat: "14g",
    Fiber: "0g",
    Sodium: "720mg"



  },

  tips: [
    "Don't overcook salmon - it should be slightly pink in the center",
    "Use wild-caught salmon for best flavor and nutrition",
    "Let the sauce caramelize slightly for deeper flavor",
    "Pair with steamed broccoli or asparagus for a complete meal"

  ]
},
  {
  name: "Caesar Salad",

  image:
    "https://images.unsplash.com/photo-1550304943-4f24f54ddde9",

  description:
    "Classic salad with crispy romaine and creamy dressing",

  difficulty: "Easy",

  category: "Mediterranean",

  rating: "4.4",

  reviews: "(198 reviews)",

  prepTime: "15 min",

  cookTime: "0 min",

  servings: "2 people",

  ingredients: [
    "1 large romaine lettuce",
    "1/2 cup Caesar dressing",
    "1/2 cup parmesan cheese, shaved",
    "1 cup croutons",
    "2 anchovy fillets (optional)",
    "Lemon wedges",
    "Black pepper"
  ],

  instructions: [
    "Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.",
    "Place lettuce in a large salad bowl.",
    "Add Caesar dressing and toss until evenly coated.",
    "Add croutons and half the parmesan cheese. Toss gently.",
    "Top with remaining parmesan shavings and anchovies if using.",
    "Serve immediately with lemon wedges and fresh black pepper."
  ],

  nutrition: {
    calories: "320 kcal",
    protein: "12g",
    Carbohydrates: "18g",
    fat: "22g",
    Fiber: "3g",
    Sodium: "680mg"
  },

  tips: [
    "Use cold, crisp lettuce for best texture",
    "Make homemade croutons for better flavor",
    "Add grilled chicken for a complete meal",
    "Don't dress salad until ready to serve"
  ]
},
{
    name: "Beef Tacos",
    image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85",
    description: "Flavorful Mexican tacos with seasoned ground beef",
    difficulty: "Easy",
    category: "American",
    rating: "4.6",
    reviews: "(278 reviews)",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "4 people",
    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "1 onion, diced",
      "2 tablespoons taco seasoning",
      "Shredded lettuce",
      "Diced tomatoes",
      "Shredded cheddar cheese",
      "Sour cream",
      "Salsa"
       ],
       
  instructions: [
    "Heat a large skillet over medium-high heat. Cook ground beef until browned.",
    "Add diced onion and cook until softened, about 5 minutes.",
    "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
    "Warm taco shells according to package directions.",
    "Fill each shell with seasoned beef.",
    "Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately."
  ],

  nutrition: {
    calories: "420 kcal",
    protein: "26g",
    Carbohydrates: "32g",
    fat: "20g",
    Fiber: "4g",
    Sodium: "780mg"
  },

  tips: [
    "Drain excess fat from beef for healthier tacos",
    "Warm shells in oven for better texture",
    "Prepare all toppings before cooking beef",
    "Use ground turkey for a lighter option"
  ]
  },
  {
    name: "Teriyaki Chicken Bowl",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19",
    description: "Sweet and savory chicken over rice with vegetables",
    difficulty: "Easy",
    category: "Asian",
    rating: "4.7",
    reviews: "(367 reviews)",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "2 people",
    ingredients: [
      "400g chicken thighs, sliced",
      "1/2 cup teriyaki sauce",
      "2 cups cooked rice",
      "1 broccoli head, florets",
      "1 carrot, julienned",
      "Sesame seeds",
      "Green onions, sliced",
      "1 tablespoon sesame oil"
    ],
        
  instructions: [
    "Heat sesame oil in a pan. Cook chicken until browned on all sides.",
    "Add teriyaki sauce to chicken, simmer for 5 minutes until sauce thickens.",
    "Meanwhile, steam broccoli and carrots until tender-crisp.",
    "Divide rice between bowls.",
    "Top with teriyaki chicken and steamed vegetables.",
    "Garnish with sesame seeds and green onions. Serve hot."
  ],

  nutrition: {
    calories: "540  kcal",
    protein: "42g",
    Carbohydrates: "58g",
    fat: "14g",
    Fiber: "4g",
    Sodium: "1240mg"
  },

  tips: [
    "Use chicken thighs for juicier meat",
    "Make homemade teriyaki sauce for better flavor control",
    "Add edamame for extra protein",
    "Meal prep by cooking rice and chicken ahead"
  ]
  },
  
  {
    name: "Mediterranean Quinoa Bowl",
    warning:true,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
    description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    difficulty: "Easy",
    category: "Mediterranean",
    rating: "4.5",
    reviews: "(156 reviews)",
    prepTime: "20 min",
    cookTime: "35 min",
    servings: "2 people",
    ingredients: [
      "1 cup quinoa",
      "Cherry tomatoes, halved",
      "Cucumber, diced",
      "Red onion, sliced",
      "Kalamata olives",
      "Feta cheese, crumbled",
      "Fresh parsley",
      "Tahini dressing"
    ],
    
  instructions: [
    "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
    "While quinoa cooks, prepare all vegetables and set aside.",
    "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
    "Fluff cooked quinoa with a fork and let cool slightly.",
    "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing.",
    "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives."
  ],

  nutrition: {
    calories: "480 kcal",
    protein: "18g",
    Carbohydrates: "58g",
    fat: "20g",
    Fiber: "10g",
    Sodium: "540mg"
  },

  tips: [
    "Rinse quinoa well to remove bitter coating",
    "Let quinoa cool before adding fresh ingredients",
    "Make extra tahini dressing - it keeps well in the fridge",
    "Add grilled chicken or chickpeas for extra protein"
  ]
  },
  {
    name: "Thai Green Curry",
    image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd",
    description: "Vibrant and aromatic curry with vegetables and coconut milk",
    difficulty: "Intermediate",
    category: "Asian",
    rating: "4.7",
    reviews: "(312 reviews)",
    prepTime: "15 min",
    cookTime: "25 min",
    servings: "4 people",
    ingredients: [
      "2 tablespoons green curry paste",
      "400ml coconut milk",
      "300g chicken breast, sliced",
      "1 red bell pepper, sliced",
      "100g green beans",
      "1 eggplant, cubed",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Fresh Thai basil leaves"
    ],
     
  instructions: [
    "Heat a large pot or wok over medium heat. Add curry paste and cook for 1 minute until fragrant.",
    "Add half the coconut milk and stir to combine with the curry paste.",
    "Add sliced chicken and cook until no longer pink, about 5 minutes.",
    "Add remaining coconut milk, vegetables, fish sauce, and palm sugar.",
    "Simmer for 15-20 minutes until vegetables are tender and sauce has thickened.",
    "Stir in fresh Thai basil leaves. Serve hot with jasmine rice."
  ],

  nutrition: {
    calories: "420  kcal",
    protein: "26g",
    Carbohydrates: "22g",
    fat: "26g",
    Fiber: "5g",
    Sodium: "890mg"
  },

  tips: [
    "Adjust spice level by using more or less curry paste",
    "Add vegetables in stages based on cooking time needed",
    "Fresh Thai basil is essential for authentic flavor",
    "Use full-fat coconut milk for richest, creamiest sauce"
  ]
  },

{
    name: "Greek Moussaka",
    warning: true,
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950",
    description: "Traditional layered eggplant casserole with lamb",
    difficulty: "Intermediate",
    category: "Mediterranean",
    rating: "4.8",
    reviews: "(234 reviews)",
    prepTime: "30 min",
    cookTime: "60 min",
    servings: "4 people",
    ingredients: [
      "3 large eggplants, sliced",
      "500g ground lamb",
      "400g canned tomatoes",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "500ml béchamel sauce",
      "100g parmesan cheese",
      "Cinnamon and oregano",
      "Olive oil"
    ],
    
  instructions: [
    "Slice eggplants, salt them, and let sit for 30 minutes. Rinse and pat dry.",
    "Brush eggplant slices with olive oil, grill or bake until softened.",
    "Cook ground lamb with onion and garlic. Add tomatoes, cinnamon, oregano. Simmer 20 minutes.",
    "Preheat oven to 180°C (350°F).",
    "Layer in baking dish: eggplant, meat sauce, eggplant, meat sauce. Top with béchamel and parmesan.",
    "Bake for 45 minutes until golden. Let rest 15 minutes before serving."
  ],

  nutrition: {
    calories: "580 kcal",
    protein: "36g",
    Carbohydrates: "32g",
    fat: "32g",
    Fiber: "8g",
    Sodium: "820mg"
  },

  tips: [
    "Salt eggplant to remove bitterness",
    "Don't skip the resting time - it helps set the layers",
    "Use ground beef if lamb is unavailable",
    "Make ahead and reheat for easier serving"
  ]
},
 
];
function showRandomRecipe() {
  var randomIndex = Math.floor(Math.random() * recipes.length);
  var recipe = recipes[randomIndex];

  document.getElementById("recipe-image").src = recipe.image;
  document.getElementById("recipe-name").textContent = recipe.name;
  document.getElementById("recipe-description").textContent = recipe.description;
  document.getElementById("difficulty-badge").textContent = recipe.difficulty;
  document.getElementById("category-badge").textContent = recipe.category;
  document.getElementById("rating-average").textContent = recipe.rating;
  document.getElementById("rating-quantity").textContent = recipe.reviews;
  document.getElementById("prep-time-display").textContent = recipe.prepTime;
  document.getElementById("cook-time-display").textContent = recipe.cookTime;
  document.getElementById("servings-display").textContent = recipe.servings;

  var ingredientsList = document.getElementById("ingredients-list");
  ingredientsList.innerHTML = "";

  for (var i = 0; i < recipe.ingredients.length; i++) {
    ingredientsList.innerHTML += `
      <li class="d-flex align-items-center gap-3 mb-3">
        <div class="ingredient-number">${i + 1}</div>
        <span>${recipe.ingredients[i]}</span>
      </li>
    `;
  }

  document.getElementById("calories-value").textContent =
    recipe.nutrition.calories;

  document.getElementById("protein-value").textContent =
    recipe.nutrition.protein;

  document.getElementById("Carbohydrates-value").textContent =
    recipe.nutrition.Carbohydrates;

  document.getElementById("fat-value").textContent =
    recipe.nutrition.fat;

  document.getElementById("Fiber-value").textContent =
    recipe.nutrition.Fiber;

  document.getElementById("Sodium-value").textContent =
    recipe.nutrition.Sodium;

  var instructionsList = document.getElementById("instructions-list");
  instructionsList.innerHTML = "";

  for (var j = 0; j < recipe.instructions.length; j++) {
    instructionsList.innerHTML += `
      <li class="d-flex align-items-start gap-3 mb-3">
        <div class="ingredient-number">${j + 1}</div>
        <span>${recipe.instructions[j]}</span>
      </li>
    `;
  }

  var tipsList = document.getElementById("tips-list");
  tipsList.innerHTML = "";

  for (var k = 0; k < recipe.tips.length; k++) {
    tipsList.innerHTML += `
      <li class="d-flex align-items-start gap-3 mb-3 tip-item">
        <div class="tip-check">
          <i class="fa-solid fa-check"></i>
        </div>

        <span>${recipe.tips[k]}</span>
      </li>
    `;
  }

  var warningBox = document.getElementById("warning-box");

  if (recipe.warning) {
    warningBox.innerHTML = `
      <div class="prep-alert">
        <div class="d-flex align-items-start gap-3">
          <i class="fa-solid fa-triangle-exclamation warning-icon"></i>

          <div>
            <h6 class="mb-1">Extended Preparation Time</h6>
            <p class="mb-0">
              This recipe requires more than 45 minutes to prepare.
              Plan accordingly!
            </p>
          </div>
        </div>
      </div>
    `;
  } else {
    warningBox.innerHTML = "";
  }
}

var tabButtons = document.querySelectorAll(".tab-btn");
var tabContents = document.querySelectorAll(".tab-content-box");

for (var i = 0; i < tabButtons.length; i++) {
  tabButtons[i].addEventListener("click", function () {
    for (var j = 0; j < tabButtons.length; j++) {
      tabButtons[j].classList.remove("active-tab");
    }

    this.classList.add("active-tab");

    for (var k = 0; k < tabContents.length; k++) {
      tabContents[k].classList.add("d-none");
    }

    var selectedTab = this.getAttribute("data-tab");

    document
      .getElementById(selectedTab + "-content")
      .classList.remove("d-none");
  });
}

window.onload = showRandomRecipe;

document
  .getElementById("try-another-btn")
  .addEventListener("click", showRandomRecipe);