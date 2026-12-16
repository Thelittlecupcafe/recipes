/* ==========================================================
   THE LITTLE CUP CAFE - RECIPE DATA
   Everything on the recipes site comes from this file.
   Photos live in the recipe-photos folder.

   ADDING A NEW RECIPE
   1. Save the photo(s) in recipe-photos (e.g. recipe-photos/my-recipe.jpg).
   2. Copy any recipe block in RECIPES below, paste it at the TOP of the
      list (newest first) and change the words.
   3. "id" must be unique, lowercase, with hyphens (it becomes the web address).
   4. "sections" is the list of sections it appears in: "everyday",
      "baking-sweets", "plant-based" and/or "little-helpers". The first one
      listed is the recipe's main section.
   5. Optional lines: "tip" (Stacey's Top Tip box), "serves" (serving note),
      "duo" (one or two extra photos). Delete the line if you don't need it.
      Optional "difficulty": "Easy" (or "Intermediate") shows a small
      difficulty line under the recipe title.
      Optional "related": ["recipe-id", "recipe-id"] to choose the "More
      recipes to try" at the bottom. If you leave it out, similar recipes
      are picked automatically.
   6. In "ings" and "method", each group is ["Group heading", [ "item", "item" ]].
      Use "" for the heading if the recipe has no groups.
      In "after" (storage, notes and so on), each block is ["Heading", "text"].
      Add a third item, a list like [ "item", "item" ], to show bullet points
      under the text. Try to use these headings so every recipe feels the
      same: "Notes", "Variations to Try", "Dietary Alternatives" and
      "Storage and Freezing".

   ADDING A SECTION
Add a new line to SECTIONS below (id, name, blurb), then use its id in a
recipe's "sections" list. It appears on the home page automatically.

CHANGING THE HOME SCREEN
   Edit FEATURED below. Put the "id" of up to 3 recipes, in the order you want.

   QUESTIONS AND ANSWERS
   Questions arrive in your email through the form. To show one on a recipe,
   add a "qa" list to that recipe, after "after". Each entry is
   ["The question", "Your answer", "First name (optional)"], like this:
     "qa": [
       ["Can I use almond milk?", "Yes, swap it 1:1.", "Sam"],
       ["Can I freeze these?", "Yes, for up to 3 months."]
     ]
   Only add a first name if the person gave one. Never add email addresses.

   RATINGS AND REVIEWS
   Ratings arrive in your email through the same form. To show one on a recipe,
   add a "reviews" list to that recipe, after "after". Each entry is
   [stars out of 5, "Their comment", "First name (optional)"], like this:
     "reviews": [
       [5, "Loved these, my kids ate them all!", "Sam"],
       [4, "Really easy and quick."]
     ]
   Only share ones you're happy to show. Never add email addresses.

   ADDING A NEW SECTION
   Add a block to SECTIONS (id, name, blurb), then use its id in a recipe's "sections".
   ========================================================== */

/* The "Ask a question" form. Paste your form link between the quotes.
   While it is empty, the form is hidden. */
var ASK_FORM_URL = "https://formspree.io/f/xgakplbe";

/* The "New recipes every week" email sign-up at the bottom of each recipe.
   Paste a form link between the quotes. While it is empty, the sign-up is hidden. */
var SIGNUP_FORM_URL = "";

var SECTIONS = [
  { id: "everyday", name: "Everyday Cooking", blurb: "Family meals, snacks and savoury recipes." },
  { id: "baking-sweets", name: "Baking & Sweets", blurb: "Cakes, pastries, cookies and desserts." },
  { id: "plant-based", name: "Plant-Based", blurb: "Vegan and vegetarian recipes and alternatives." },
  { id: "little-helpers", name: "Little Helpers", blurb: "Cooking and baking with children, and family kitchen fun." }
];

/* The 3 recipes shown on the home screen */
var FEATURED = [
  "pancakes-berries-mascarpone-cream",
  "leftover-prawn-pasta",
  "baked-zucchini-fries"
];

var RECIPES = [
  {
    "id": "sausage-ragu",
    "sections": [
      "everyday"
    ],
    "title": "Sausage Ragu: A Slow Cooked Weekly Favourite",
    "short": "Sausage Ragu",
    "dek": "A rich, slow cooked sausage ragu that’s super cheap to make and goes a long way, with a quick version for busy nights.",
    "difficulty": "Easy",
    "hero": "recipe-photos/sausage-ragu.jpg",
    "alt": "Sausage ragu with casarecce",
    "intro": [
      "This is a slow cooked sauce, but I’ve also included a quick variation for those short on time. It’s a weekly go-to in our house, definitely my toddler’s favourite, and even better, it’s super cheap to make and it goes a long way!"
    ],
    "duo": [
      [
        "recipe-photos/sausage-ragu-2.jpg",
        "The ragu after a long, slow simmer"
      ]
    ],
    "tip": "Use whichever pork sausages you like, even the cheapest if you’re working to a budget. The flavour comes from the herbs, so you’ll get the same result.",
    "name": "Sausage Ragu",
    "ings": [
      [
        "Soffritto",
        [
          "Extra virgin olive oil, a good glug",
          "1 brown onion, diced",
          "1 carrot, diced",
          "1–2 celery stalks, diced"
        ]
      ],
      [
        "Ragu",
        [
          "6–8 pork sausages",
          "½ cup white wine",
          "1 jar passata (plain or with basil)",
          "1 tin diced tomatoes, preferably Italian (or cherry tomatoes for a sweeter taste)",
          "Water, to rinse out the tin and jar",
          "Salt and pepper, to taste"
        ]
      ],
      [
        "Dried herbs",
        [
          "Basil, thyme, oregano, fennel and parsley (or use an Italian blend or mixed herbs, whichever you have in the pantry)"
        ]
      ],
      [
        "To serve",
        [
          "Pasta of choice (I tend to use casarecce or penne, but it’s also great with long pasta such as spaghetti)"
        ]
      ]
    ],
    "method": [
      [
        "Soffritto and sausage",
        [
          "Over medium–low heat, add a good glug of extra virgin olive oil, the diced onion, carrot and celery. This is your soffritto. Cook for a few minutes, allowing the vegetables to soften.",
          "Remove the casings from the sausages, then crumble the sausage with your hands into the soffritto. Keep stirring until browned."
        ]
      ],
      [
        "Sauce",
        [
          "Increase the heat and deglaze the pan with the white wine. Allow the alcohol to cook off, which takes about 2 minutes. You’ll be able to smell the difference when it has evaporated.",
          "Add the passata and the diced tomatoes. Fill the empty tin with water, rinse it into the passata jar, then shake and pour it into the pot so you get every last bit of tomato. If you’re using cherry tomatoes, squish them with the back of a spoon once they’ve heated and softened so they break down into the sauce.",
          "Stir through and wait for the sauce to begin to bubble, then reduce the heat back to low. Add salt and pepper to taste and the dried herbs."
        ]
      ],
      [
        "Simmer",
        [
          "Simmer uncovered, stirring occasionally, for 2–4 hours. The sauce will reduce and become thick and rich."
        ]
      ],
      [
        "Pasta",
        [
          "Cook your pasta in salted boiling water as per the packet directions, then toss through the sauce."
        ]
      ]
    ],
    "after": [
      [
        "Quick Version (for the time poor)",
        "Follow the method above, but use 2 jars of passata and ¼ cup of water. It will thicken and still be rich in a much shorter time, about 20–30 minutes."
      ],
      [
        "Storage and Freezing",
        "Fridge: covered, for up to 3 days. Freezer: airtight, for up to 3 months. Thaw overnight and reheat. Store the sauce only. Don’t add the pasta before storing."
      ],
      [
        "Notes",
        "This is a rich sauce, so it’s also delicious spooned over mashed potato or polenta in place of pasta."
      ]
    ]
  },
  {
    "id": "pancakes-berries-mascarpone-cream",
    "sections": [
      "baking-sweets",
      "little-helpers"
    ],
    "title": "Pancakes with Strawberry Jam, Fresh Berries and Mascarpone Cream: Cooking with a Toddler",
    "short": "Pancakes with Jam, Berries and Mascarpone Cream",
    "dek": "Pancakes stacked with strawberry jam, piped mascarpone cream and a pile of fresh berries, perfect to make with a toddler.",
    "difficulty": "Easy",
    "hero": "recipe-photos/pancakes-berries-mascarpone-cream.jpg",
    "alt": "Pancake stack topped with piped mascarpone cream, blueberries, raspberries and blackberries",
    "intro": [
      "Cooking with a toddler is messy, memory making and delicious, and these pancakes are the perfect recipe to make together.",
      "We stack them with strawberry jam, piped mascarpone cream and a pile of fresh berries. Use as many berries as you desire, because it’s the best bit!"
    ],
    "tip": "The mascarpone cream was leftover from another recipe, but I use a 2:1 ratio of thickened cream to mascarpone, with icing sugar to taste. Mascarpone splits quickly, so make sure your cream is almost at stiff peaks before adding it, and work fast.",
    "name": "Pancakes with Strawberry Jam, Fresh Berries and Mascarpone Cream",
    "ings": [
      [
        "Pancakes",
        [
          "160g plain flour",
          "1 tablespoon baking powder",
          "3 tablespoons sugar",
          "½ teaspoon salt",
          "1 cup milk",
          "1 egg",
          "4 tablespoons melted butter, plus extra butter for cooking",
          "Vanilla"
        ]
      ],
      [
        "Mascarpone cream",
        [
          "200g thickened cream",
          "Icing sugar, to taste (a good amount)",
          "100g mascarpone"
        ]
      ],
      [
        "To serve",
        [
          "Strawberry jam (I use a real fruit, thick, chunky, home-style jam, but there’s no right answer here, so use the one you enjoy)",
          "A mix of your favourite berries (I used blueberries, raspberries and blackberries because that’s what we had on hand)"
        ]
      ]
    ],
    "method": [
      [
        "Batter",
        [
          "Mix together the flour, salt, baking powder and sugar, and set aside.",
          "Whisk together the egg, milk, melted butter and vanilla.",
          "Pour the flour mixture into the liquid and fold until just combined. You still want some lumps in the mixture."
        ]
      ],
      [
        "Cook",
        [
          "Heat a pan with some butter. Once it’s hot and melted, pour in some batter.",
          "Wait 2–3 minutes until you see lots of bubbles on top of the pancake, then flip it over and cook the other side for 2 minutes, until both sides are golden.",
          "Continue until you’ve used all the batter."
        ]
      ],
      [
        "Mascarpone cream",
        [
          "Whip the cream with icing sugar until soft peaks form.",
          "Add the mascarpone and whip until combined and stiff peaks form. This only takes about 1 minute, so be quick, as the mascarpone will split."
        ]
      ],
      [
        "Stack",
        [
          "Wash your berries and add the mascarpone cream to a piping bag.",
          "Cover a pancake in jam, then add another pancake, and repeat until you’ve created your ideal stack.",
          "Pipe on the cream and finish with berries."
        ]
      ]
    ],
    "after": [
      [
        "Notes",
        "There’s no right answer when it comes to the jam or the berries, so use what you enjoy and what you have on hand."
      ]
    ]
  },
  {
    "id": "creamy-garlic-pasta-bake",
    "sections": [
      "everyday"
    ],
    "title": "Creamy Garlic Pasta Bake with Leftover Schnitzel and Spinach",
    "short": "Creamy Garlic Pasta Bake",
    "dek": "A fridge-clearing bake with leftover schnitzel, spinach and a creamy, cheesy garlic sauce.",
    "difficulty": "Easy",
    "hero": "recipe-photos/creamy-garlic-pasta-bake.jpg",
    "alt": "Golden, bubbling creamy garlic pasta bake with rigatoni in a glass baking dish",
    "intro": [
      "Use up that leftover chicken schnitzel, or any schnitzel you have on hand.",
      "Paired with a creamy, cheesy garlic sauce and spinach, it’s an easy way to clean out the fridge at the end of the week and use up some pantry staples."
    ],
    "duo": [
      [
        "recipe-photos/creamy-garlic-pasta-bake-2.jpg",
        "Chopped crumbed schnitzel, a ball of scamorza and a tub of fresh spinach ready to go"
      ],
      [
        "recipe-photos/creamy-garlic-pasta-bake-3.jpg",
        "A serve of creamy garlic pasta bake with melted golden cheese, spinach and schnitzel"
      ]
    ],
    "tip": "Cook your pasta 4 minutes less than the packet directions, as it will continue cooking in the oven.",
    "name": "Creamy Garlic Pasta Bake",
    "ings": [
      [
        "Pasta",
        [
          "500g rigatoni, penne or spirals"
        ]
      ],
      [
        "Creamy garlic sauce",
        [
          "3 tablespoons butter",
          "4 cloves garlic, crushed or diced",
          "3 tablespoons plain flour",
          "500ml warm milk",
          "250ml cream",
          "3 good handfuls Parmesan cheese",
          "1 heaped teaspoon chicken stock",
          "Mixed herbs, to taste",
          "Salt and pepper, to taste"
        ]
      ],
      [
        "Schnitzel, spinach and topping",
        [
          "3 leftover schnitzels (I used veal)",
          "150g spinach",
          "200g scamorza (any melting cheese such as dry mozzarella or a grated cheese mix will be fine)"
        ]
      ]
    ],
    "method": [
      [
        "Pasta",
        [
          "Boil a pot of salted water and cook your pasta for 4 minutes less than the packet directions."
        ]
      ],
      [
        "Sauce",
        [
          "Melt the butter in a saucepan over medium heat. Add the garlic and cook for 1 minute, then add the flour and whisk into a paste. Continue cooking the flour for 2 minutes.",
          "Slowly add the warm milk while whisking, to make sure no lumps form. Add the cream and allow the sauce to thicken.",
          "Add the Parmesan, salt, pepper, stock and herbs, and taste until seasoned to your liking. Set aside."
        ]
      ],
      [
        "Schnitzel",
        [
          "Chop the schnitzels into your desired size. I was catering for a toddler, so I diced mine."
        ]
      ],
      [
        "Combine and bake",
        [
          "Preheat your oven to 180°C conventional. Drain the pasta, leaving a few tablespoons of the pasta water, then combine the pasta, sauce, schnitzel and spinach. Pour into a baking dish.",
          "Cover with the cheese and bake for 20 to 25 minutes, until golden on top.",
          "Serve and enjoy!"
        ]
      ]
    ],
    "after": [
      [
        "Notes",
        "Veal schnitzel is what I had, but chicken or any other leftover schnitzel works just as well. I diced mine small because I have a toddler, but you can leave it in larger pieces if you prefer."
      ]
    ]
  },
  {
    "id": "baked-zucchini-fries",
    "sections": [
      "everyday",
      "plant-based"
    ],
    "title": "Baked Zucchini Fries with a Parmesan Herb Panko Crumb",
    "short": "Baked Zucchini Fries",
    "dek": "Crispy, golden and full of Parmesan and herb flavour: a baked snack, nibble or dinner side.",
    "difficulty": "Easy",
    "hero": "recipe-photos/baked-zucchini-fries.jpg",
    "alt": "Golden baked zucchini fries with a Parmesan herb panko crumb, piled on a white serving plate",
    "intro": [
      "Here’s a guilt-free afternoon snack, pre-dinner nibble or even a dinner side. It’s an easy way to help increase your vegetable intake and enjoy it while you’re at it.",
      "Zucchini is a fairly boring vegetable on its own, but it’s delicious when used the right way. Crispy, golden and full of Parmesan and herb flavour, these are vegetarian and perfect for sharing."
    ],
    "tip": "The thinner you slice your zucchini, the crispier your fries will be. I cut mine somewhere between a shoestring and a steak fry.",
    "serves": "This recipe uses one medium zucchini with the measurements below.",
    "name": "Baked Zucchini Fries",
    "ings": [
      [
        "Zucchini",
        [
          "1 medium zucchini, sliced into chip-sized pieces"
        ]
      ],
      [
        "Bowl 1: Flour",
        [
          "½ cup plain flour",
          "Salt and pepper"
        ]
      ],
      [
        "Bowl 2: Egg",
        [
          "2 eggs, whisked well"
        ]
      ],
      [
        "Bowl 3: Crumb",
        [
          "150g panko crumbs",
          "3 big handfuls Parmesan cheese",
          "Mixed herbs (I used an Italian blend for my toddler)",
          "Salt and pepper"
        ]
      ],
      [
        "To bake",
        [
          "Extra virgin olive oil, for drizzling (or use oil spray)"
        ]
      ],
      [
        "To serve (optional)",
        [
          "Dipping sauce such as aioli, lemon mayo or garlic dip"
        ]
      ]
    ],
    "method": [
      [
        "Set up",
        [
          "Preheat your oven to 200°C and line a baking sheet.",
          "Set up three bowls. In the first, mix the flour with salt and pepper. In the second, whisk the eggs well. In the third, combine the panko crumbs with the Parmesan, salt, pepper and herbs."
        ]
      ],
      [
        "Prepare the zucchini",
        [
          "Slice the zucchini into chip-sized pieces. The thinner they are, the crispier they will be. I cut mine between a shoestring and a steak fry size."
        ]
      ],
      [
        "Crumb",
        [
          "Dip each piece in the flour, then the egg, then the crumb. Lay them onto your lined baking sheet."
        ]
      ],
      [
        "Bake",
        [
          "Drizzle with oil or spray, then bake for 10 minutes.",
          "Turn them all over and continue baking for a further 10 to 15 minutes, until nicely golden."
        ]
      ],
      [
        "Serve",
        [
          "Serve while hot and enjoy! Eat them as they are, or add a dipping sauce such as aioli, lemon mayo or garlic dip."
        ]
      ]
    ],
    "after": [
      [
        "Variations to Try",
        "I used an Italian herb blend for my toddler. For more spice and flavour, try garlic powder, onion powder, paprika, Moroccan seasoning or Cajun seasoning. Any of these would work well."
      ],
      [
        "Leftovers",
        "Refrigerate leftovers and reheat for a few minutes at 180°C. They will taste just as good, but they won’t crisp up quite as nicely the second time around."
      ]
    ]
  },
  {
    "id": "leftover-prawn-pasta",
    "sections": [
      "everyday"
    ],
    "title": "Leftover Prawn Pasta: A Quick Way to Use Up Christmas Prawns",
    "short": "Leftover Prawn Pasta",
    "dek": "Use up leftover Christmas prawns in a fresh, quick pasta that’s on the table in under 30 minutes.",
    "difficulty": "Easy",
    "hero": "recipe-photos/leftover-prawn-pasta.jpg",
    "alt": "Spaghetti tossed in a tomato sauce with prawns, finished with chopped parsley",
    "intro": [
      "Easy and quick! Use up those leftover prawns after Christmas lunch and make something new and fresh to keep everyone happy.",
      "If you’re wanting a mid-week, super quick meal with the extra benefits of some veg and omega 3 from your prawns, then this is it. It’s a time saver and it’s on the table in under 30 minutes."
    ],
    "tip": "Your prawns are already cooked, so they don’t need to be cooked a second time. This will make them tough. Toss them through off the heat and let the residual heat warm them.",
    "name": "Leftover Prawn Pasta",
    "ings": [
      [
        "Pasta and prawns",
        [
          "500g fresh or dried spaghetti or linguine (I used spaghetti)",
          "Any amount of leftover cooked prawns, or 200g raw prawns, peeled and deveined"
        ]
      ],
      [
        "Sauce",
        [
          "Extra virgin olive oil",
          "1 onion, small diced",
          "1 carrot, small diced",
          "2 celery stalks, small diced",
          "1 jar passata, plus ⅓ jar of water",
          "Fresh or dried basil, to taste",
          "Pepper, to taste"
        ]
      ],
      [
        "To serve",
        [
          "Extra basil and parsley, finely chopped (optional)"
        ]
      ]
    ],
    "method": [
      [
        "Pasta",
        [
          "Boil a large pot of salted water and cook your pasta as per the packet directions."
        ]
      ],
      [
        "Sauce",
        [
          "Over medium heat, add some extra virgin olive oil, the onion, carrot and celery. This makes your soffritto.",
          "Allow to soften, then add the passata, the water, pepper and basil. Bring to a simmer while your pasta cooks."
        ]
      ],
      [
        "Prawns",
        [
          "If using leftover cooked prawns, there’s nothing to do yet. They’re added at the end.",
          "If using raw prawns, add them to the sauce for the last 2 minutes to cook. They won’t take long at all."
        ]
      ],
      [
        "Toss and serve",
        [
          "Once your pasta is cooked and your sauce has reduced, turn off all the heat. Drag the pasta into the sauce along with some of the pasta water, and toss your cooked prawns through. The residual heat will warm the prawns without creating a tough texture.",
          "Serve and enjoy! Finish with some finely chopped basil and parsley, if desired."
        ]
      ]
    ],
    "after": [
      [
        "Notes",
        "I removed the tails from my prawns because I have a toddler and it’s just easier for serving, but feel free to leave them on."
      ]
    ]
  },
  {
    "id": "baked-veggie-fritter-bites",
    "sections": [
      "everyday",
      "plant-based",
      "little-helpers"
    ],
    "title": "Baked Veggie Fritter Bites",
    "short": "Baked Veggie Fritter Bites",
    "dek": "Grate, squeeze, mix and bake: an easy fritter for whatever veg you have on hand.",
    "difficulty": "Easy",
    "hero": "recipe-photos/baked-veggie-fritter-bites.jpg",
    "alt": "Tray of golden baked vegetable fritter bites resting on paper towel",
    "intro": [
      "Another messy toddler creation! This one may be overstimulating for kids with sensory sensitivities.",
      "Halfway through I realised my toddler doesn’t like sticky or grated veg, but he powered through and kept trying until we finished the recipe, even if we ended up with a lot of veg flicked across the kitchen in the meantime.",
      "Baking with a toddler is such a fundamental task for fine motor and general life skills. Cooking is so incredibly important, and it’s an easy time to slow down and spend it together."
    ],
    "duo": [
      [
        "recipe-photos/baked-veggie-fritter-bites-2.jpg",
        "Pumpkin, zucchini and peeled potatoes on a chopping board ready to be grated"
      ]
    ],
    "tip": "These are super simple to change to whatever you have on hand. Just remember to use 1 egg and 3 tablespoons of plain flour for every 2 cups of veg and cheese.",
    "name": "Baked Veggie Fritter Bites",
    "ings": [
      [
        "",
        [
          "2 cups grated veg and cheese of choice (see the combinations below, or just use what you have)",
          "1 egg",
          "3 tablespoons plain flour",
          "Salt, pepper and herbs of choice",
          "Extra virgin olive oil, for spraying, brushing or drizzling"
        ]
      ]
    ],
    "method": [
      [
        "Prep the veg",
        [
          "Grate your veg. Anything that can be grated with the skin on, such as zucchini or carrots, just needs a wash. You’ll keep a lot more nutrients this way. For things like potatoes, please peel first.",
          "Place the veg in a clean tea towel or paper towel and squeeze out the excess liquid."
        ]
      ],
      [
        "Mix",
        [
          "Place the veg in a bowl with your grated or crumbled cheese. Mix through the herbs, egg and flour until well combined into a sticky, firm mixture. It’s best to use your hands for this."
        ]
      ],
      [
        "Shape",
        [
          "On a lined tray, place even 1–2 tablespoon portions. If you wet your hands, you’ll find it easier to shape them into small, even snacks that can be easily held and eaten by little hands.",
          "These will not be pretty, because cooking with a toddler is messy!"
        ]
      ],
      [
        "Bake",
        [
          "Spray or brush the tops with oil. If you don’t have anything on hand, simply drizzle some extra virgin olive oil over the top.",
          "Bake in a preheated 200°C oven for 20–25 minutes, turning them over halfway, until golden on both sides.",
          "Remove from the oven and allow to cool on paper towel to remove any excess oil."
        ]
      ],
      [
        "Serve",
        [
          "Serve with hummus or another favourite dip or sauce, or simply enjoy them as they are."
        ]
      ]
    ],
    "after": [
      [
        "Variations to Try",
        "If you’re after a set recipe, here are some of my favourite combinations. This time we used pumpkin, potato and zucchini with pepper, mixed herbs and some leftover light cheddar-style cheese, but use anything you have on hand. For some extra crunch, swap the flour for breadcrumbs.",
        [
          "Sweet potato, corn, spring onion and cheddar",
          "Zucchini, broccoli, peas and feta",
          "Carrot, potato, parsnip and herbs",
          "Pumpkin, spinach, mozzarella and Parmesan",
          "Potato, peas, pumpkin, Parmesan and zucchini",
          "Sweet potato, carrot, potato, zucchini and herbs"
        ]
      ],
      [
        "Dietary Alternatives",
        "For a vegan version, replace the egg and flour with ⅓–½ cup chickpea flour and a few tablespoons of plant-based milk or water to bind your 2 cups of veg mix. Start with ⅓ cup of chickpea flour, then add the liquid slowly, mixing after each addition, until the mixture is sticky and holds together. Add a little more chickpea flour if it’s too wet. Leave out the cheese or use a plant-based one."
      ],
      [
        "Storage and Freezing",
        "These keep in the fridge for 3 days. To freeze, place them on a tray for an hour so they don’t stick together, then transfer to airtight bags or containers. Reheat from frozen in a 180°C oven."
      ]
    ]
  },
  {
    "id": "vegetable-tortellini-in-brodo",
    "sections": [
      "everyday",
      "plant-based"
    ],
    "title": "Vegetable-Filled Tortellini in Brodo",
    "short": "Vegetable-Filled Tortellini in Brodo",
    "dek": "The quickest meal you’ll ever make: small-diced veg, a light broth and tortellini.",
    "difficulty": "Easy",
    "hero": "recipe-photos/vegetable-tortellini-in-brodo.jpg",
    "alt": "Bowl of tortellini in brodo with diced carrot, zucchini, tomato, celery and parsley",
    "intro": [
      "This is the quickest meal you’ll ever make, and it’s one we rely on for lunch several days a week. It’s quick, warm, filling and packed with veg.",
      "I’m just working with what I know my toddler will eat, so I use a big mix of small-diced vegetables in a light broth with tortellini. Change the veg to suit your family."
    ],
    "tip": "I use a prosciutto-filled tortellini because that’s what my toddler enjoys, but any will work fine. For a vegetarian option, choose spinach and ricotta or a cheese-filled one, and use vegetable stock.",
    "name": "Vegetable-Filled Tortellini in Brodo",
    "serves": "This recipe makes enough for a family of 4, so you’ll need to adjust it to suit your needs.",
    "ings": [
      [
        "Tortellini and stock",
        [
          "400–500g fresh tortellini (any filling)",
          "7–9 cups stock, powder or liquid (I use a 3:2:1 ratio of meat, chicken and vegetable stock; use all vegetable stock for a vegetarian version)",
          "Pepper, to taste"
        ]
      ],
      [
        "Vegetables",
        [
          "4 cups mixed vegetables, small diced (these are the ones I use, but feel free to do the same or choose your own)",
          "Potato, carrot, tomato, zucchini, pumpkin, cauliflower, savoy cabbage, borlotti beans, peas, green beans, onion, leek, celery, chard, spinach and parsley"
        ]
      ]
    ],
    "method": [
      [
        "Vegetables",
        [
          "Heat some oil in a large pan and sauté all the veg for a few minutes.",
          "Cover with the stock and bring to the boil. Cook for a few minutes to soften the veg."
        ]
      ],
      [
        "Tortellini",
        [
          "Add the tortellini and keep it at a boil. It only needs a few minutes, so follow the packet directions."
        ]
      ],
      [
        "Serve",
        [
          "Season with pepper and serve immediately."
        ]
      ]
    ],
    "after": [
      [
        "Notes",
        "If you want to avoid cutting veg, you can definitely use frozen veg in exactly the same way. Change the ingredients to suit your needs, and use whatever veg your family will eat."
      ],
      [
        "Dietary Alternatives",
        "For a vegetarian version, choose a spinach and ricotta or cheese-filled tortellini and use all vegetable stock."
      ],
      [
        "Storage",
        "This one is best served and eaten straight away."
      ]
    ]
  },
  {
    "id": "pesto-pumpkin-pasta",
    "sections": [
      "everyday",
      "plant-based"
    ],
    "title": "Pesto Pumpkin Pasta: An Easy Meal to Suit the Whole Family",
    "short": "Pesto Pumpkin Pasta",
    "dek": "A toddler favourite that’s on the table in under 30 minutes.",
    "difficulty": "Easy",
    "hero": "recipe-photos/pesto-pumpkin-pasta.jpg",
    "alt": "A bowl of strozzapreti pasta with pesto, pancetta and roasted pumpkin",
    "intro": [
      "This is one of my toddler’s favourites, and it takes no skill at all! The pumpkin and pesto work together to create a sweet yet salty flavour mix the whole family will love.",
      "It’s a meal in under 30 minutes that doesn’t break the bank, and there’s plenty of extra hidden veg thanks to the soffritto mix."
    ],
    "tip": "I use pancetta, however it isn’t widely available, so feel free to substitute guanciale or, as a last resort, bacon. Alternatively, leave it out and you’ve got a vegetarian version that is just as delicious.",
    "name": "Pesto Pumpkin Pasta",
    "serves": "This recipe makes 4 adult servings, so you’ll need to adjust it to suit your needs.",
    "ings": [
      [
        "Pasta and pumpkin",
        [
          "500g fresh or dried pasta (I’ve used strozzapreti, but it isn’t widely available outside of Italy, so use what you have on hand or choose a pasta that suits)",
          "300g pumpkin, diced (about 3 handfuls)",
          "Extra virgin olive oil",
          "Salt and pepper"
        ]
      ],
      [
        "Sauce",
        [
          "200g pancetta, diced",
          "1 brown onion, diced",
          "1 carrot, diced",
          "1 celery stalk, diced (these three make your soffritto)",
          "2–3 garlic cloves, diced or crushed, or a good tablespoon of jarred garlic (adjust to taste)",
          "1 container of fresh basil pesto, or 3 large tablespoons of jarred pesto, depending on what’s available at your local store",
          "100g Parmesan cheese, grated",
          "100ml thickened or cooking cream (optional, see notes)"
        ]
      ]
    ],
    "method": [
      [
        "Pumpkin",
        [
          "Lay the diced pumpkin on a baking tray, coat with extra virgin olive oil and pepper, and bake for about 20 minutes, or until soft and golden."
        ]
      ],
      [
        "Pasta",
        [
          "While the pumpkin is baking, boil a pot of salted water and cook your pasta as per the packet directions. Make your sauce in a separate pan."
        ]
      ],
      [
        "Sauce",
        [
          "Heat extra virgin olive oil in a pan over medium heat. Add the pancetta and cook for a few minutes to allow the fat time to render.",
          "Add your soffritto mix along with a good grind of pepper and continue cooking to soften the vegetables and render the pancetta. This will take 5–8 minutes in total. The pancetta fat will render and the pancetta will become crispy (guanciale cooks in a similar time frame, however bacon will cook a lot faster).",
          "Once the pancetta is crispy, add the garlic and stir through for no more than 30 seconds before the next step, as it will burn quickly.",
          "Add your pesto and allow a few minutes for it to become fragrant. This is when you can add the cream, if using, and continue cooking to thicken and reduce while you wait for your pasta. Without cream, set the sauce to the side until your pasta has finished cooking."
        ]
      ],
      [
        "Serve",
        [
          "Transfer the pasta straight into the sauce, allowing some pasta water to follow. Stir through the Parmesan and serve with the baked pumpkin on top."
        ]
      ]
    ],
    "after": [
      [
        "Notes",
        "For an even creamier sauce base, stir through 100ml of thickened or cooking cream, and use whatever pasta you have in the pantry."
      ],
      [
        "Dietary Alternatives",
        "Leave out the pancetta for a vegetarian version."
      ],
      [
        "Storage",
        "This one is best served and eaten straight away."
      ]
    ]
  },
  {
    "id": "banana-strawberry-swirl-bread",
    "sections": [
      "baking-sweets",
      "little-helpers"
    ],
    "title": "Banana and Strawberry Swirl Bread: Toddler Hands and All the Mess",
    "short": "Banana and Strawberry Swirl Bread",
    "dek": "A moist, golden loaf with a ribbon of strawberry jam through the middle.",
    "difficulty": "Easy",
    "hero": "recipe-photos/banana-strawberry-swirl-bread.jpg",
    "alt": "A banana and strawberry swirl loaf cut in half on a white board",
    "intro": [
      "This banana bread is made with toddler hands and all the mess! It’s a moist, golden loaf with a ribbon of strawberry jam swirled right through the middle."
    ],
    "duo": [
      [
        "recipe-photos/banana-strawberry-swirl-bread-2.jpg",
        "Slices of banana and strawberry swirl bread on a wooden board"
      ]
    ],
    "tip": "Make sure your jam is thick and real fruit, so it doesn’t add extra liquid to the bread.",
    "name": "Banana and Strawberry Swirl Bread",
    "ings": [
      [
        "Banana bread",
        [
          "4 ripe bananas",
          "125g butter, softened or melted",
          "150g brown sugar",
          "3 eggs",
          "75g plain yoghurt or sour cream",
          "Vanilla",
          "250g self-raising flour",
          "1 tsp baking powder"
        ]
      ],
      [
        "Swirl",
        [
          "5 tablespoons thick, real fruit strawberry jam"
        ]
      ]
    ],
    "method": [
      [
        "",
        [
          "Preheat the oven to 180°C, or 160°C fan forced.",
          "Peel and mash the bananas.",
          "In a separate bowl, cream the softened or melted butter with the sugar until thick and smooth.",
          "Add the eggs, yoghurt, vanilla and mashed bananas and mix through well.",
          "Add the flour and baking powder and fold through until just combined.",
          "Pour half of the mixture into a lined 2lb loaf tin (approximately 21 x 11cm). Swirl through the jam, then top with the remaining banana mixture.",
          "Bake for 30 minutes.",
          "Cover the loaf and bake for a further 30 minutes.",
          "Leave to cool in the tin for 2 hours.",
          "Remove from the tin and leave to cool fully before cutting and serving."
        ]
      ]
    ],
    "after": [
      [
        "Variations to Try",
        "Experiment with different jam flavours. They’re all going to be amazing with the banana flavour."
      ],
      [
        "Storage and Freezing",
        "Keeps for 5 days covered at room temperature. It can also be sliced and frozen for up to 3 months."
      ]
    ]
  },
  {
    "id": "banana-nutella-swirl-bread",
    "sections": [
      "baking-sweets",
      "little-helpers"
    ],
    "title": "Baking with a Toddler: Messy Hands, Big Skills and a Banana Nutella Swirl Bread",
    "short": "Banana Nutella Swirl Bread",
    "dek": "No fancy tools, just a bowl, a fork and a whisk. Made for curious little helpers.",
    "difficulty": "Easy",
    "hero": "recipe-photos/banana-nutella-swirl-bread.jpg",
    "alt": "A banana Nutella swirl loaf cut in half to show the chocolate swirl",
    "intro": [
      "Learning kitchen skills is one of the most valuable things any person can pick up, and we all know how stressful (and messy) a small person in the kitchen can be.",
      "But ignore the mess, because it can be cleaned up. Ignore the extra egg that landed on the floor instead of in the bowl, because they’re learning a big skill and loving every minute of it, right up to the first taste of fresh banana Nutella bread.",
      "There are no fancy tools in this bake, just a bowl, a fork and a whisk. It’s the perfect recipe for curious, ready-to-help little hands."
    ],
    "duo": [
      [
        "recipe-photos/banana-nutella-swirl-bread-2.jpg",
        "A toddler’s hands mashing bananas in a glass bowl with a fork"
      ],
      [
        "recipe-photos/banana-nutella-swirl-bread-3.jpg",
        "Banana batter swirled with Nutella in a lined loaf tin"
      ]
    ],
    "name": "Banana Nutella Swirl Bread",
    "ings": [
      [
        "",
        [
          "4 ripe bananas",
          "3 eggs",
          "75g plain yoghurt or sour cream",
          "125g unsalted butter, melted",
          "150g brown sugar",
          "250g self-raising flour",
          "1 tsp baking powder",
          "200g Nutella"
        ]
      ]
    ],
    "method": [
      [
        "",
        [
          "Peel and mash the bananas until smooth. This is the perfect job for little hands with a fork.",
          "Add the eggs and yoghurt and mix until well combined.",
          "Melt the butter and stir in the sugar until dissolved. Add to the banana mixture and combine well.",
          "Mix the flour and baking powder together, then add to the wet ingredients. Mix only until combined. Do not overmix.",
          "Warm the Nutella slightly in the microwave so it’s easy to swirl.",
          "Line a 2lb loaf tin (approximately 23 x 13 cm) with baking paper. Pour in half the banana mixture.",
          "Dollop half the Nutella on top and swirl through with a skewer.",
          "Pour in the remaining banana mixture and repeat with the remaining Nutella, swirling again.",
          "Bake at 180°C (160°C fan-forced) for 60 to 70 minutes, until a skewer comes out clean.",
          "Cover with foil at the 30-minute mark to stop the top browning too much.",
          "Leave the bread in the tin to cool fully before slicing and serving."
        ]
      ]
    ],
    "after": [
      [
        "Storage and Freezing",
        "Keep covered at room temperature for up to 5 days. Alternatively, slice and freeze for up to 3 months, which makes a perfect grab-and-go snack."
      ]
    ]
  },
  {
    "id": "blueberry-lemon-cupcakes",
    "sections": [
      "baking-sweets"
    ],
    "title": "Pretty in Pink: Fresh, Sweet and Zesty Blueberry and Lemon Cupcakes",
    "short": "Blueberry and Lemon Cupcakes",
    "dek": "Pantry staples, fresh blueberries and lemon. No fake flavouring, no added colours.",
    "difficulty": "Intermediate",
    "hero": "recipe-photos/blueberry-lemon-cupcakes.jpg",
    "alt": "Blueberry and lemon cupcakes with pink buttercream on a wooden board",
    "intro": [
      "Wanting something fresh, zesty and sweet? This is your new go-to bake! With pantry staples, fresh blueberries and lemon, you can’t go wrong.",
      "There’s no fake flavouring and no added colours, and you’ll be sure to please the crowd."
    ],
    "tip": "The buttercream must be made with real block unsalted butter or it will not work. There is no substitute. If it’s coming up dry or isn’t mixing through fully, add a tablespoon of boiling water to help it warm up and come together.",
    "name": "Blueberry and Lemon Cupcakes",
    "ings": [
      [
        "Cupcakes",
        [
          "150g unsalted butter, at room temperature",
          "150g caster sugar",
          "3 eggs",
          "150g self-raising flour",
          "Zest of 1 lemon",
          "100g blueberries, washed and rolled through 1 tablespoon of plain flour"
        ]
      ],
      [
        "Blueberry coulis",
        [
          "200g blueberries, washed",
          "25g caster sugar",
          "1 tablespoon lemon juice"
        ]
      ],
      [
        "Buttercream",
        [
          "200g unsalted butter, at room temperature",
          "400g icing sugar",
          "3–4 tablespoons blueberry coulis"
        ]
      ],
      [
        "To decorate",
        [
          "Extra fresh blueberries",
          "A little extra lemon zest"
        ]
      ]
    ],
    "method": [
      [
        "",
        [
          "Preheat the oven to 180°C (160°C fan-forced) and line a 12-hole muffin tray with paper cases.",
          "Cream the butter and sugar together. This is easiest in a bench mixer or with electric beaters. You want it light and fluffy, and the sugar should dissolve into the butter.",
          "Add the eggs, self-raising flour and lemon zest and beat until smooth, about 30 seconds. Be careful not to overmix.",
          "Fold through the blueberries. The flour coating helps stop them sinking to the bottom of the batter.",
          "Spoon the mixture into the cases and bake for 20–22 minutes, or until a skewer comes out clean. Remove from the oven and immediately transfer to a cooling rack to prevent the bases going soggy."
        ]
      ],
      [
        "Coulis",
        [
          "While the cupcakes bake, add the blueberries, lemon juice and sugar to a small saucepan over low heat, mashing with a fork until the mixture softens. This will take a few minutes.",
          "Blend until smooth, then pass through a sieve to make sure it’s free of lumps. Leave to cool completely."
        ]
      ],
      [
        "Buttercream",
        [
          "Beat the room-temperature butter until smooth. Add the icing sugar and mix until fully incorporated. Slowly add the coulis one spoonful at a time, as you don’t want to soften the buttercream too much."
        ]
      ],
      [
        "Decorate",
        [
          "Once the cupcakes are completely cool, it’s time to decorate. Swirl the buttercream on top, drizzle over a spoonful of coulis, then finish with a few fresh blueberries and a sprinkle of lemon zest to really make them stand out."
        ]
      ]
    ],
    "after": [
      [
        "Variations to Try",
        "Why not put your own twist on this recipe and try different flavour combinations with raspberries or strawberries?"
      ],
      [
        "Storage and Freezing",
        "These beauties will keep for 3 days, covered, at room temperature. Remove the fresh berries and they can be refrigerated, covered, for up to a week, or frozen for up to 3 months."
      ]
    ]
  }
];
