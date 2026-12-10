var recipes = [
  //Caesar Salad
  {
    rat: 4.4,
    reviews: 198,
    img: 'imge/photo-1546793665-c74683f339c1',
    prepTime: 15,
    CookTime: 0,
    Servings: 2,
    difficulty: "Easy",
    cuisine: "Mediterranean",
    title: 'Caesar Salad',
    desc: 'Classic salad with crispy romaine and creamy dressing',
    ingredients: [
      '1 large romaine lettuce',
      '1/2 cup Caesar dressing',
      '1/2 cup parmesan cheese, shaved',
      '1 cup croutons',
      '2 anchovy fillets (optional)',
      'Lemon wedges',
      'Black pepper',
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
      calories: 320,
      protein: 12,
      carbs: 18,
      fat: 22,
      fiber: 3,
      sodium: 680,
    },
    Chef: [
      'Use cold, crisp lettuce for best texture',
      'Make homemade croutons for better flavor',
      'Add grilled chicken for a complete meal',
      `Don't dress salad until ready to serve`,
    ]

  },
  //Honey Garlic Salmon
  {
    rat: 4.9,
    reviews: 187,
    img: 'imge/photo-1467003909585-2f8a72700288',
    prepTime: 10,
    CookTime: 15,
    Servings: 2,
    difficulty: "Easy",
    cuisine: "Seafood",
    title: 'Honey Garlic Salmon',
    desc: 'Pan-seared salmon with a sweet and savory glaze',
    ingredients: [
      '2 salmon fillets (6oz each)',
      '3 tablespoons honey',
      '2 tablespoons soy sauce',
      '4 cloves garlic, minced',
      '1 tablespoon olive oil',
      '1 teaspoon fresh ginger, grated',
      'Sesame seeds for garnish',
      'Green onions, sliced',
    ],
    instructions: [
      "Pat salmon fillets dry with paper towels. Season with salt and pepper.",
      "In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger",
      "Heat olive oil in a large skillet over medium-high heat.",
      "Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden.",
      "Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes.",
      "Garnish with sesame seeds and sliced green onions. Serve with steamed vegetables or rice."
    ],
    nutrition: {
      calories: 380,
      protein: 35,
      carbs: 28,
      fat: 14,
      fiber: 0,
      sodium: 720,
    },
    Chef: [
      `Don't overcook salmon - it should be slightly pink in the center`,
      'Use wild-caught salmon for best flavor and nutrition',
      'Let the sauce caramelize slightly for deeper flavor',
      `Pair with steamed broccoli or asparagus for a complete meal`,
    ]

  },
  //Vegetable Curry
  {
    rat: 4.6,
    reviews: 289,
    img: 'imge/photo-1585032226651-759b368d7246',
    prepTime: 20,
    CookTime: 30,
    Servings: 4,
    difficulty: "Easy",
    cuisine: "Asian",
    title: 'Vegetable Curry',
    desc: 'Hearty vegetarian curry with coconut milk',
    ingredients: [
      '2 potatoes, cubed',
      '1 cauliflower, florets',
      '2 carrots, sliced',
      '1 can chickpeas',
      '400ml coconut milk',
      '3 tablespoons curry powder',
      '1 onion, diced',
      '3 cloves garlic, minced',
      'Fresh spinach',
    ],
    instructions: [
      "Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.",
      "Add potatoes and carrots, cook for 5 minutes.",
      "Pour in coconut milk and 1 cup water. Bring to simmer.",
      "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
      "Stir in fresh spinach and cook until wilted.",
      "Serve hot over basmati rice or with naan bread."
    ],
    nutrition: {
      calories: 380,
      protein: 14,
      carbs: 48,
      fat: 16,
      fiber: 12,
      sodium: 480,
    },
    Chef: [
      `Add vegetables in order of cooking time needed`,
      'Adjust curry powder amount to taste',
      'Use full-fat coconut milk for creamier curry',
      `Add protein like tofu or paneer if desired`,
    ]

  },
  //Lasagna Bolognese
  {
    rat: 4.9,
    reviews: 478,
    img: 'imge/photo-1574894709920-11b28e7367e3',
    prepTime: 30,
    CookTime: 90,
    Servings: 4,
    difficulty: "Intermediate",
    cuisine: "Italian",
    title: 'Lasagna Bolognese',
    desc: 'Layered Italian pasta with rich meat sauce and béchamel',
    ingredients: [
      '12 lasagna sheets',
      '500g ground beef',
      '400g canned tomatoes',
      '1 onion, diced',
      '2 carrots, diced',
      '500ml béchamel sauce',
      '200g mozzarella, grated',
      '100g parmesan cheese',
      'Fresh basil',
    ],
    instructions: [
      "Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.",
      "Cook lasagna sheets according to package directions. Drain and set aside.",
      "Preheat oven to 180°C (350°F).",
      "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.",
      "Top final layer with béchamel, mozzarella, and parmesan cheese.",
      "Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving."
    ],
    nutrition: {
      calories: 680,
      protein: 42,
      carbs: 58,
      fat: 28,
      fiber: 6,
      sodium: 920,
    },
    Chef: [
      `Make bolognese sauce a day ahead for better flavor`,
      `Don't skip the resting time after baking`,
      'Use fresh pasta sheets for best texture',
      `Freeze leftovers in individual portions`,
    ]

  },
  //Beef Tacos
  {
    rat: 4.6,
    reviews: 278,
    img: 'imge/photo-1565299585323-38d6b0865b47',
    prepTime: 13,
    CookTime: 20,
    Servings: 4,
    difficulty: "Easy",
    cuisine: "American",
    title: 'Beef Tacos',
    desc: 'Flavorful Mexican tacos with seasoned ground beef',
    ingredients: [
      '500g ground beef',
      '8 taco shells',
      '1 onion, diced',
      '2 tablespoons taco seasoning',
      'Shredded lettuce',
      'Diced tomatoes',
      'Shredded cheddar chees',
      'Sour cream',
      'Salsa',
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
      calories: 420,
      protein: 26,
      carbs: 32,
      fat: 20,
      fiber: 4,
      sodium: 780,
    },
    Chef: [
      `Drain excess fat from beef for healthier tacos`,
      `Warm shells in oven for better texture`,
      'Prepare all toppings before cooking beef',
      `Use ground turkey for a lighter option`,
    ]

  },
  //Classic Beef Burger
  {
    rat: 4.6,
    reviews: 421,
    img: 'imge/photo-1568901346375-23c9450c58cd',
    prepTime: 15,
    CookTime: 20,
    Servings: 4,
    difficulty: "Easy",
    cuisine: "American",
    title: 'Classic Beef Burger',
    desc: 'Juicy homemade burger with all the fixings',
    ingredients: [
      '500g ground beef (80/20)',
      '4 burger buns',
      '4 slices cheddar cheese',
      'Lettuce leaves',
      'Tomato slices',
      'Red onion, sliced',
      'Pickles',
      'Burger sauce or condiments',

    ],
    instructions: [
      "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
      "Season patties generously with salt and pepper on both sides.",
      "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
      "Add cheese slices in the last minute of cooking and cover to melt.",
      "Toast burger buns lightly on the grill or in a pan.",
      "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce."
    ],
    nutrition: {
      calories: 650,
      protein: 38,
      carbs: 42,
      fat: 35,
      fiber: 2,
      sodium: 920,
    },
    Chef: [
      `Don't press down on burgers while cooking - keeps them juicy`,
      `Make indent in center to prevent burger from puffing up`,
      'Let patties rest for 2-3 minutes before serving',
      `Toast buns for better texture and flavor`,
    ]

  },
  //Greek Moussaka
  {
    rat: 4.8,
    reviews: 234,
    img: 'imge/photo-1601050690597-df0568f70950',
    prepTime: 30,
    CookTime: 60,
    Servings: 4,
    difficulty: "Intermediate",
    cuisine: "Mediterranean",
    title: 'Greek Moussaka',
    desc: 'Traditional layered eggplant casserole with lamb',
    ingredients: [
      '3 large eggplants, sliced',
      '500g ground lamb',
      '400g canned tomatoes',
      '1 onion, diced',
      '3 cloves garlic, minced',
      '500ml béchamel sauce',
      '100g parmesan cheese',
      'Cinnamon and oregano',
      'Olive oil',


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
      calories: 580,
      protein: 36,
      carbs: 32,
      fat: 32,
      fiber: 8,
      sodium: 820,
    },
    Chef: [
      `Salt eggplant to remove bitterness`,
      `Don't skip the resting time - it helps set the layers`,
      'Use ground beef if lamb is unavailable',
      `Make ahead and reheat for easier serving`,
    ]
  },
  //Thai Green Curry
  {
    rat: 4.7,
    reviews: 312,
    img: 'imge/photo-1455619452474-d2be8b1e70cd',
    prepTime: 15,
    CookTime: 25,
    Servings: 4,
    difficulty: "Intermediate",
    cuisine: "Asian",
    title: 'Thai Green Curry',
    desc: 'Vibrant and aromatic curry with vegetables and coconut milk',
    ingredients: [
      '2 tablespoons green curry paste',
      '400ml coconut milk',
      '300g chicken breast, sliced',
      '1 red bell pepper, sliced',
      '100g green beans',
      '1 eggplant, cubed',
      '2 tablespoons fish sauce',
      '1 tablespoon palm sugar',
      'Fresh Thai basil leaves',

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
      calories: 420,
      protein: 26,
      carbs: 22,
      fat: 26,
      fiber: 5,
      sodium: 890,
    },
    Chef: [
      `Adjust spice level by using more or less curry paste`,
      `Add vegetables in stages based on cooking time needed`,
      'Fresh Thai basil is essential for authentic flavor',
      `Use full-fat coconut milk for richest, creamiest sauce`,
    ]

  },
  //Mediterranean Quinoa Bowl
  {
    rat: 4.5,
    reviews: 156,
    img: 'imge/photo-1546069901-ba9599a7e63c',
    prepTime: 20,
    CookTime: 35,
    Servings: 2,
    difficulty: "Easy",
    cuisine: "Mediterranean",
    title: 'Mediterranean Quinoa Bowl',
    desc: 'Healthy bowl with quinoa, vegetables, and tahini dressing',
    ingredients: [
      '1 cup quinoa',
      'Cherry tomatoes, halved',
      'Cucumber, diced',
      'Red onion, sliced',
      'Kalamata olives',
      'Feta cheese, crumbled',
      'Fresh parsley',
      'Tahini dressing',

    ],
    instructions: [
      "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
      "While quinoa cooks, prepare all vegetables and set aside.",
      "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
      "Fluff cooked quinoa with a fork and let cool slightly",
      "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
      "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing."
    ],
    nutrition: {
      calories: 480,
      protein: 18,
      carbs: 58,
      fat: 20,
      fiber: 10,
      sodium: 540,
    },
    Chef: [
      `Rinse quinoa well to remove bitter coating`,
      `Let quinoa cool before adding fresh ingredients`,
      'Make extra tahini dressing - it keeps well in the fridge',
      `Add grilled chicken or chickpeas for extra protein`,
    ]

  },
  //Teriyaki Chicken Bowl
  {
    rat: 4.7,
    reviews: 367,
    img: 'imge/photo-1546069901-eacef0df6022',
    prepTime: 15,
    CookTime: 20,
    Servings: 2,
    difficulty: "Easy",
    cuisine: "Asian",
    title: 'Teriyaki Chicken Bowl',
    desc: 'Delicious bowl with teriyaki chicken, vegetables, and rice',
    ingredients: [
      '400g chicken thighs, sliced',
      '1/2 cup teriyaki sauce',
      '2 cups cooked rice',
      '1 broccoli head, florets',
      '1 carrot, julienned',
      'Sesame seeds',
      'Green onions, sliced',
      '1 tablespoon sesame oil',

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
      calories: 540,
      protein: 42,
      carbs: 58,
      fat: 14,
      fiber: 4,
      sodium: 1240,
    },
    Chef: [
      `Use chicken thighs for juicier meat`,
      `Make homemade teriyaki sauce for better flavor control`,
      'Add edamame for extra protein',
      `Meal prep by cooking rice and chicken ahead`,
    ]

  },
  //Shrimp Scampi
  {
    rat: 4.8,
    reviews: 356,
    img: 'imge/photo-1633504581786-316c8002b1b9',
    prepTime: 10,
    CookTime: 15,
    Servings: 2,
    difficulty: "Easy",
    cuisine: "Seafood",
    title: 'Shrimp Scampi',
    desc: 'Garlicky shrimp in white wine butter sauce',
    ingredients: [
      '400g large shrimp, peeled',
      '300g linguine pasta',
      '6 cloves garlic, minced',
      '1/2 cup white wine',
      '4 tablespoons butter',
      '2 tablespoons olive oil',
      'Fresh parsley, chopped',
      'Lemon juice and zes',
      'Red pepper flakes',

    ],
    instructions: [
      "Cook linguine according to package directions. Reserve 1 cup pasta water.",
      "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
      "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
      "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
      "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
      "Garnish with parsley, lemon zest, and serve immediately."
    ],
    nutrition: {
      calories: 520,
      protein: 33,
      carbs: 54,
      fat: 18,
      fiber: 3,
      sodium: 620,
    },
    Chef: [
      `Don't overcook shrimp - they cook very quickly`,
      `Use good quality white wine for best flavor`,
      'Toss pasta in sauce for maximum flavor absorption',
      `Add extra lemon for bright, fresh taste`,
    ]

  },
  //Margherita Pizza
  {
    rat: 4.9,
    reviews: 512,
    img: 'imge/photo-1574071318508-1cdbab80d002',
    prepTime: 90,
    CookTime: 12,
    Servings: 2,
    difficulty: "Intermediate",
    cuisine: "Italian",
    title: 'Margherita Pizza',
    desc: 'Classic Italian pizza with fresh mozzarella and basil',
    ingredients: [
      '300g pizza dough',
      '200g crushed tomatoes',
      '250g fresh mozzarella',
      'Fresh basil leaves',
      '2 tablespoons olive oil',
      '2 cloves garlic, minced',
      'Salt and pepper to taste',
      'Parmesan cheese for topping',

    ],
    instructions: [
      "Let pizza dough come to room temperature and rest for 1 hour.",
      "Preheat oven to maximum temperature (usually 250°C/480°F).",
      "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
      "Roll out dough on a floured surface to desired thickness.",
      "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.",
      "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan."
    ],
    nutrition: {
      calories: 580,
      protein: 24,
      carbs: 68,
      fat: 22,
      fiber: 4,
      sodium: 920,
    },
    Chef: [
      `Use a pizza stone for crispier crust`,
      `Don't overload with toppings - less is more`,
      'Add basil after baking to keep it fresh',
      `Let dough rest properly for best texture`,
    ]

  },
  //Creamy Spaghetti Carbonara
  {
    rat: 4.8,
    reviews: 234,
    img: 'imge/photo-1612874742237-6526221588e3',
    prepTime: 15,
    CookTime: 20,
    Servings: 4,
    difficulty: "Easy",
    cuisine: "Italian",
    title: 'Creamy Spaghetti Carbonara',
    desc: 'A classic Italian pasta dish with eggs, cheese, and pancetta',
    ingredients: [
      '400g spaghetti pasta',
      '200g pancetta or guanciale, diced',
      '4 large eggs',
      '100g Pecorino Romano cheese, grated',
      '50g Parmesan cheese, grated',
      'Freshly ground black pepper',
      'Salt for pasta water',
    ],
    instructions: [
      "Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
      "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
      "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.",
      "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.",
      "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.",
      "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!"
    ],
    nutrition: {
      calories: 520,
      protein: 28,
      carbs: 62,
      fat: 18,
      fiber: 3,
      sodium: 680,
    },
    Chef: [
      `Use room temperature eggs for a smoother sauce consistency`,
      `Work quickly when mixing eggs with hot pasta to avoid scrambling`,
      `Reserve extra pasta water - it's the secret to perfect creaminess`,
      `Freshly grated cheese makes all the difference in flavor`,
      `Never add cream - authentic carbonara is made with eggs only`,
    ]


  },
  //Pad Thai
  {
    rat: 4.8,
    reviews: 445,
    img: 'imge/photo-1559314809-0d155014e29e',
    prepTime: 20,
    CookTime: 15,
    Servings: 2,
    difficulty: "Intermediate",
    cuisine: "Asian",
    title: 'Pad Thai',
    desc: 'Popular Thai stir-fried noodles with shrimp and peanuts',
    ingredients: [
      '200g rice noodles',
      '200g shrimp, peeled ',
      '2 eggs',
      '3 tablespoons tamarind paste',
      '2 tablespoons fish sauce',
      '1 tablespoon palm sugar',
      'Bean sprouts',
      'Crushed peanuts',
      'Lime wedges and cilantro',

    ],
    instructions: [
      "Soak rice noodles in warm water for 30 minutes. Drain and set aside.",
      "Mix tamarind paste, fish sauce, and palm sugar to make the sauce.",
      "Heat wok over high heat. Scramble eggs and set aside.",
      "Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.",
      "Add scrambled eggs and bean sprouts. Toss everything together.",
      "Serve topped with crushed peanuts, lime wedges, and cilantro."
    ],
    nutrition: {
      calories: 540,
      protein: 32,
      carbs: 62,
      fat: 16,
      fiber: 4,
      sodium: 1120,
    },
    Chef: [
      `Don't oversoak noodles or they'll be mushy`,
      `Cook on high heat for authentic wok flavor`,
      'Balance sweet, sour, and salty flavors',
      `Prepare all ingredients before starting to cook`,
    ]

  },
  //BBQ Pulled Pork
  {
    rat: 4.7,
    reviews: 412,
    img: 'imge/photo-1529692236671-f1f6cf9683ba',
    prepTime: 15,
    CookTime: 240,
    Servings: 4,
    difficulty: "Easy",
    cuisine: "American",
    title: 'BBQ Pulled Pork',
    desc: 'Slow-cooked tender pork in smoky barbecue sauce',
    ingredients: [
      '1kg pork shoulder',
      '1 cup BBQ sauce',
      '1/2 cup apple cider vinegar',
      '2 tablespoons brown sugar',
      '1 tablespoon paprika',
      '1 tablespoon garlic powder',
      'Burger buns',
      'Coleslaw for serving',

    ],
    instructions: [
      "Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.",
      "Place pork in slow cooker with apple cider vinegar and 1/2 cup water.",
      "Cook on low for 8 hours or high for 4 hours until meat is very tender.",
      "Remove pork and shred with two forks. Discard excess fat.",
      "Return shredded pork to slow cooker, mix with BBQ sauce.",
      "Serve on toasted buns with coleslaw on top."
    ],
    nutrition: {
      calories: 620,
      protein: 48,
      carbs: 52,
      fat: 22,
      fiber: 3,
      sodium: 1180,
    },
    Chef: [
      `Use pork shoulder for best results - it stays moist`,
      `Let pork rest before shredding for juicier meat`,
      'Make your own BBQ sauce for better flavor',
      `Leftovers freeze well for up to 3 months`,
    ]

  },
  //French Onion Soup
  {
    rat: 4.7,
    reviews: 267,
    img: 'imge/photo-1547592166-23ac45744acd',
    prepTime: 15,
    CookTime: 60,
    Servings: 4,
    difficulty: "Intermediate",
    cuisine: "Mediterranean",
    title: 'French Onion Soup',
    desc: 'Rich beef broth with caramelized onions and melted cheese',
    ingredients: [
      '4 large onions, thinly sliced',
      '4 tablespoons butter',
      '1 liter beef broth',
      '1/2 cup white wine',
      '2 bay leaves',
      'Fresh thyme',
      'Baguette slices',
      '200g Gruyère cheese, grated',

    ],
    instructions: [
      "Melt butter in a large pot. Add onions and cook slowly for 40 minutes, stirring occasionally until caramelized.",
      "Add white wine and deglaze the pot, scraping up brown bits.",
      "Pour in beef broth, add bay leaves and thyme. Simmer for 20 minutes.",
      "Meanwhile, toast baguette slices until golden",
      "Ladle soup into oven-safe bowls. Top with toasted bread and cheese.",
      "Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot."
    ],
    nutrition: {
      calories: 380,
      protein: 18,
      carbs: 36,
      fat: 18,
      fiber: 4,
      sodium: 980,
    },
    Chef: [
      `Patience is key - don't rush the onion caramelization`,
      `Use good quality beef broth for best flavor`,
      'Gruyère can be substituted with Swiss cheese',
      `Watch carefully when broiling to avoid burning`,
    ]

  },
];

changeRecipe()


function changeRecipe() {

 var newValue = Math.floor(Math.random() * recipes.length);
 var oldValue ;
 while (oldValue === newValue) {
  var newValue = Math.floor(Math.random() * recipes.length);
}
oldValue = newValue;

 var ingredinet='';
   for(var i=0 ; i<recipes[newValue].ingredients.length ; i++ ){
    ingredinet +=`<div class="d-flex align-items-center gap-3">
                                                    <div class="p-2 bg-main rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                                                        style="width: 30px; height: 30px;">
                                                        <span class=" text-white ">${i + 1}</span>
                                                    </div>
                                                    <span class="text-dark"> ${recipes[newValue].ingredients[i]}</span>
                                                </div>`;
   }
 var instruction='';
   for(var i=0 ; i<recipes[newValue].instructions.length ; i++ ){
    instruction +=`<div class=" d-flex flex-row align-items-center gap-4">
                                                <div class="p-2 bg-main rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                                                    style="width: 40px; height: 40px;">
                                                    <span class=" text-white fw-bold">${i + 1}</span>
                                                </div>
                                                <span class="text-dark"> ${recipes[newValue].instructions[i]}</span>
                                            </div>`;
   }
   var chef='';
   for(var i=0 ; i<recipes[newValue].Chef.length ; i++ ){
    chef +=`<div class="Chef-card  rounded-3 p-4 d-flex align-items-center gap-3">
                                                <i class="fa-solid fa-circle-check fs-5 flex-shrink-0"
                                                    style="color: #ea6c0c;"></i>
                                                <span class="text-dark">${recipes[newValue].Chef[i]}</span>
                                            </div>`
  }


  document.getElementById('myRecipes').innerHTML = `<div class="row g-0 ">
                    <div class="col-lg-5 position-relative">
                        <img src="${recipes[newValue].img}.avif"
                            class="img-fluid w-100 h-100 object-fit-cover recipe-img " alt="...">
                        <div
                            class="position-absolute top bg-white rounded-pill px-4 py-2 d-flex align-items-center gap-1 shadow">
                            <i class="fa-solid fa-star text-warning small"></i>
                            <span class="fw-bold text-dark small">${recipes[newValue].rat}</span>
                            <span class="text-muted small">(${recipes[newValue].reviews} reviews)</span>
                        </div>
                        <div class="position-absolute bottom bg-white rounded-4 py-3 shadow ">
                            <div class="d-flex justify-content-evenly align-items-center text-center ">
                                <div class="d-flex flex-column align-items-center gap-1">
                                    <i class="fa-solid fa-clock fs-5 main-color"></i>
                                    <p class="text-secondary small mb-0">Prep Time</p>
                                    <p class="fw-bold text-dark mb-0">${recipes[newValue].prepTime} min</p>
                                </div>
                                <div class="d-flex flex-column align-items-center gap-1">
                                    <i class="fa-solid fa-fire-burner fs-5 text-danger"></i>
                                    <p class="text-secondary small mb-0">Cook Time</p>
                                    <p class="fw-bold text-dark mb-0">${recipes[newValue].CookTime} min</p>
                                </div>
                                <div class="d-flex flex-column align-items-center gap-1">
                                    <i class="fa-solid fa-user-group fs-5 text-primary"></i>
                                    <p class="text-secondary small mb-0">Servings</p>
                                    <p class="fw-bold text-dark mb-0">${recipes[newValue].Servings} people</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-7 ">
                        <div class="card-body px-5 scroll-2">
                            <div class="d-flex flex-wrap align-items-center gap-2 my-3">
                                <p class="rounded-pill px-3 py-1 small bg-success bg-opacity-25 text-success mb-0">
                                    ${recipes[newValue].difficulty}
                                </p>
                                <p class="rounded-pill px-3 py-1 small bg-primary bg-opacity-25 text-primary mb-0">
                                    ${recipes[newValue].cuisine}</p>
                            </div>

                            <div class="d-flex justify-content-between align-items-start mb-1">
                                <div class="">
                                    <h2 class="fw-bold text-dark mb-1">${recipes[newValue].title}</h2>
                                    <p class="text-muted mb-4">${recipes[newValue].desc}
                                    </p>
                                </div>
                                <div class="d-flex align-items-center gap-2">
                                    <div class="p-2 icon rounded-3">
                                        <i class="fa-solid fa-bookmark fs-5 main-color "></i>
                                    </div>
                                    <div class="p-2 icon rounded-3">
                                        <i class="fa-solid fa-share-nodes fs-5 main-color"></i>
                                    </div>

                                </div>

                            </div>
                            <div id="prepAlert"
                                class="d-flex gap-3 align-items-center bg-danger bg-opacity-25 rounded-3 p-3 mb-4 ${recipes[newValue].prepTime +recipes[newValue].CookTime > 45 ? '' : 'd-none'} time">
                                <i class="fa-solid fa-triangle-exclamation text-danger fs-4 flex-shrink-0"></i>
                                <div class=" ">
                                    <h6 style="color: #660202;" class="mb-0 fw-semibold">Extended Preparation Time</h6>
                                    <p class="text-danger small mb-0">This recipe requires more than 45 minutes to
                                        prepare. Plan accordingly!
                                    </p>
                                </div>
                            </div>
                            <div class="mb-5">
                                <ul class="nav nav-tabs justify-content-center mb-5" id="myTab" role="tablist">
                                    <li class="nav-item" role="presentation">
                                        <button class="nav-link active px-4 py-3 fw-semibold text-secondary"
                                            id="home-tab" data-bs-toggle="tab" data-bs-target="#home-tab-pane"
                                            type="button" role="tab" aria-controls="home-tab-pane" aria-selected="true">
                                            <i class="fa-solid fa-list-check me-2"></i>Ingredients
                                        </button>
                                    </li>
                                    <li class="nav-item" role="presentation">
                                        <button class="nav-link px-4 py-3 fw-semibold text-secondary" id="profile-tab"
                                            data-bs-toggle="tab" data-bs-target="#profile-tab-pane" type="button"
                                            role="tab" aria-controls="profile-tab-pane" aria-selected="false">
                                            <i class="fa-solid fa-book-open me-2"></i>Instructions
                                        </button>
                                    </li>
                                    <li class="nav-item" role="presentation">
                                        <button class="nav-link px-4 py-3 fw-semibold text-secondary" id="contact-tab"
                                            data-bs-toggle="tab" data-bs-target="#contact-tab-pane" type="button"
                                            role="tab" aria-controls="contact-tab-pane" aria-selected="false">
                                            <i class="fa-solid fa-chart-pie me-2"></i>Nutrition
                                        </button>
                                    </li>
                                    <li class="nav-item" role="presentation">
                                        <button class="nav-link px-4 py-3 fw-semibold text-secondary" id="investing-tab"
                                            data-bs-toggle="tab" data-bs-target="#investing-tab-pane" type="button"
                                            role="tab" aria-controls="investing-tab-pane" aria-selected="false">
                                            <i class="fa-solid fa-lightbulb me-2"></i>Chef's Tips
                                        </button>
                                    </li>
                                </ul>
                                <div class="tab-content" id="myTabContent">
                                    <div class="tab-pane fade show active" id="home-tab-pane" role="tabpanel"
                                        aria-labelledby="home-tab" tabindex="0">
                                        <div class="bg-warning-subtle p-3 rounded-4 scroll-1">
                                            <div class="d-flex flex-column gap-3">
                                                ${ingredinet}

                                            </div>
                                        </div>

                                    </div>
                                    <div class="tab-pane fade" id="profile-tab-pane" role="tabpanel"
                                        aria-labelledby="profile-tab" tabindex="0">
                                        <div class=" scroll-1 d-flex flex-column gap-4">
                                            ${instruction}
                                        </div>
                                    </div>
                                    <div class="tab-pane fade" id="contact-tab-pane" role="tabpanel"
                                        aria-labelledby="contact-tab" tabindex="0">
                                        <div class="row g-3 scroll-1 nutrition-grid">
                                            <div class="col-12 col-md-6">
                                                <div
                                                    class="bg-body-tertiary rounded-3 p-3 d-flex align-items-center justify-content-between gap-3">
                                                    <div class="d-flex align-items-center gap-3">
                                                        <div class="nutrition-icon rounded-3 d-flex align-items-center justify-content-center    main-color"
                                                            style="background-color: #ffe8d6; ">
                                                            <i class="fa-solid fa-fire"></i>
                                                        </div>
                                                        <span class="fw-medium text-secondary">Calories</span>
                                                    </div>
                                                    <span class="fw-bold fs-5 text-dark">${recipes[newValue].nutrition.calories} kcal</span>
                                                </div>
                                            </div>
                                            <div class="col-12 col-md-6">
                                                <div
                                                    class="bg-body-tertiary rounded-3 p-3 d-flex align-items-center justify-content-between gap-3">
                                                    <div class="d-flex align-items-center gap-3">
                                                        <div class="nutrition-icon rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                                                            style="background-color: #dbeafe; color: #2563eb;">
                                                            <i class="fa-solid fa-dumbbell"></i>
                                                        </div>
                                                        <span class="fw-medium text-secondary">Protein</span>
                                                    </div>
                                                    <span class="fw-bold fs-5 text-dark">${recipes[newValue].nutrition.protein}g</span>
                                                </div>
                                            </div>
                                            <div class="col-12 col-md-6">
                                                <div
                                                    class="bg-body-tertiary rounded-3 p-3 d-flex align-items-center justify-content-between gap-3">
                                                    <div class="d-flex align-items-center gap-3">
                                                        <div class="nutrition-icon rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                                                            style="background-color: #fef3c7; color: #d97706;">
                                                            <i class="fa-solid fa-wheat-awn"></i>
                                                        </div>
                                                        <span class="fw-medium text-secondary">Carbohydrates</span>
                                                    </div>
                                                    <span class="fw-bold fs-5 text-dark">${recipes[newValue].nutrition.carbs}g</span>
                                                </div>
                                            </div>
                                            <div class="col-12 col-md-6">
                                                <div
                                                    class="bg-body-tertiary rounded-3 p-3 d-flex align-items-center justify-content-between gap-3">
                                                    <div class="d-flex align-items-center gap-3">
                                                        <div class="nutrition-icon rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                                                            style="background-color: #fee2e2; color: #dc2626;">
                                                            <i class="fa-solid fa-droplet"></i>
                                                        </div>
                                                        <span class="fw-medium text-secondary">Fat</span>
                                                    </div>
                                                    <span class="fw-bold fs-5 text-dark">${recipes[newValue].nutrition.fat}g</span>
                                                </div>
                                            </div>
                                            <div class="col-12 col-md-6">
                                                <div
                                                    class="bg-body-tertiary rounded-3 p-3 d-flex align-items-center justify-content-between gap-3">
                                                    <div class="d-flex align-items-center gap-3">
                                                        <div class="nutrition-icon rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                                                            style="background-color: #dcfce7; color: #16a34a;">
                                                            <i class="fa-solid fa-seedling"></i>
                                                        </div>
                                                        <span class="fw-medium text-secondary">Fiber</span>
                                                    </div>
                                                    <span class="fw-bold fs-5 text-dark">${recipes[newValue].nutrition.fiber}g</span>
                                                </div>
                                            </div>
                                            <div class="col-12 col-md-6">
                                                <div
                                                    class="bg-body-tertiary rounded-3 p-3 d-flex align-items-center justify-content-between gap-3">
                                                    <div class="d-flex align-items-center gap-3">
                                                        <div class="nutrition-icon rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                                                            style="background-color: #fce7f3; color: #db2777;">
                                                            <i class="fa-solid fa-cube"></i>
                                                        </div>
                                                        <span class="fw-medium text-secondary">Sodium</span>
                                                    </div>
                                                    <span class="fw-bold fs-5 text-dark">${recipes[newValue].nutrition.sodium}mg</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="tab-pane fade" id="investing-tab-pane" role="tabpanel"
                                        aria-labelledby="investing-tab" tabindex="0">
                                        <div class="d-flex flex-column gap-3 scroll-1">
                                            ${chef}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="try-wrap mt-5 pt-4">
                                <button onclick="changeRecipe()"
                                    class="linear-gradient shadow rounded-3 px-4 py-3 d-inline-flex align-items-center gap-2 text-white fw-semibold border-0 btn-try-recipe ">
                                    <i class="fa-solid fa-arrows-rotate "></i>
                                    <span>Try Another Recipe</span>
                                </button>
                            </div>

                        </div>
                    </div>
                </div>`;
}