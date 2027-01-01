/* =====================================================================
   CONFIG: everything you may want to edit is in this file,
   and every page uses it.
   Leave a value as "" and the page simply hides it. Nothing unfinished
   is ever shown to visitors.
   ===================================================================== */
const CONFIG = {
  phone: "+91 91806 01643",       // With country code, e.g. "+91 98765 43210". Turns on WhatsApp booking and calls.
  instagram: "",   // STILL NEEDED. Full link.
  email: "",       // Optional.

  address: "Ground floor, 1/G, 4th Main Road, near RV College of Architecture, Banashankari 6th Stage, 4th Block, Bengaluru, Karnataka 560109",
  lat: 12.8787774, lng: 77.5142027,
  maps: "https://maps.app.goo.gl/6FkPi6QNE1MaZB1JA",

  hoursConfirmed: false,   // STILL NEEDED. Check the times, then set to true.
  hours: {                 // 24-hour clock, India time. Use null for a closed day.
    Monday: ["08:00","23:00"], Tuesday: ["08:00","23:00"], Wednesday: ["08:00","23:00"], Thursday: ["08:00","23:00"],
    Friday: ["08:00","23:00"], Saturday: ["08:00","23:00"], Sunday: ["08:00","23:00"]
  },

  // The two big panels on the Games page. price: e.g. "₹150 an hour". Leave "" to hide.
  zones: [
    { title: "Gaming room", book: "Gaming room", price: "", photo: "assets/hero-friends.webp", alt: "Two people holding controllers in front of a football game", text: "Book the room for your group and pick your games when you get here." },
    { title: "Table games", book: "Table games", price: "", photo: "assets/stock/ludo.webp", alt: "Ludo board covered in counters, dice and cards", text: "Ludo, UNO, chess and cards, with food at the same table." },
    { title: "Pool", book: "Pool", price: "", photo: "assets/hero-pool.webp", alt: "Our pool table with green cloth and carved legs", text: "Our own full table, a few steps from your seat." },
    { title: "PS5", book: "PS5", price: "", photo: "assets/stock/ps5.webp", alt: "White PS5 console with its controller", text: "Pick up a controller and settle in for a longer session." }
  ],
  bookingKinds: ["Gaming room", "PS5", "Pool", "Ludo", "UNO", "Table games"],
  maxPlayers: 20,
// Game cards. type: "PS5" or "Table games". book: which button to pre-select on the booking page.
  // Delete any line you do not have. The ones with home: true show on the home page.
  games: [
    { name: "Gaming room", type: "PS5", players: "For your group", text: "Bring your friends and book the room together.", photo: "assets/hero-friends.webp", book: "Gaming room", home: true },
    { name: "PS5", type: "PS5", players: "1 to 4 players", text: "Bring a rival or play solo on the big screen.", photo: "assets/stock/ps5.webp", book: "PS5", home: true, homeOnly: true },
    // cover: true shows the whole game box instead of cropping the picture to fill the card.
    { name: "GTA 6", type: "PS5", players: "1 player", text: "Settle in and explore. Rated for adults only.", photo: "assets/games/gta-6.webp", book: "PS5", cover: true },
    { name: "GTA 5", type: "PS5", players: "1 player", text: "Los Santos, still the classic. Rated for adults only.", photo: "assets/games/gta-5.webp", book: "PS5", cover: true },
    { name: "EA Sports FC 27", type: "PS5", players: "1 to 4 players", text: "The new FIFA. Pick a team and settle it in one match.", photo: "assets/games/fc-27.webp", book: "PS5", cover: true },
    { name: "Racing games", type: "PS5", players: "1 to 2 players", text: "Fast laps, close finishes, one more go.", photo: "assets/stock/controllers.webp", book: "PS5" },
    { name: "Mortal Kombat 1", type: "PS5", players: "2 players", text: "Best of three. Loser buys the coffee. Rated for adults only.", photo: "assets/games/mortal-kombat-1.webp", book: "PS5", cover: true },
    { name: "Ludo", type: "Table games", players: "2 to 4 players", text: "Roll a six to start, then race all four tokens home.", photo: "assets/stock/ludo.webp", book: "Ludo", home: true },
    { name: "UNO", type: "Table games", players: "2 to 10 players", text: "Match the colour or number. Call it at one card.", photo: "assets/stock/uno.svg", book: "UNO", home: true },
    { name: "Pool", type: "Table games", players: "2 to 4 players", text: "Pot your set, then the black to win.", photo: "assets/hero-pool.webp", book: "Pool", home: true },
    { name: "Block tower", type: "Table games", players: "2 or more players", text: "Pull one out, put it on top, do not breathe.", photo: "assets/tower.webp", book: "Table games", home: true },
    { name: "Chess", type: "Table games", players: "2 players", text: "A slow game that goes well with a slow coffee.", photo: "assets/stock/chess.webp", book: "Table games", home: true },
    { name: "Playing cards", type: "Table games", players: "2 or more players", text: "One deck, any game your table agrees on.", photo: "assets/stock/cards.webp", book: "Table games", home: true },
    { name: "Snakes and ladders", type: "Table games", players: "2 to 6 players", text: "Up the ladders, down the snakes, first to 100.", photo: "assets/stock/dice.webp", book: "Table games" },
    { name: "Strategy board games", type: "Table games", players: "3 to 5 players", text: "For a table with a whole evening to spare.", photo: "assets/stock/strategy.webp", book: "Table games" }
  ],

  // Posters: kind "cafe" turns on the front page, kind "games" in the games slider below it, and all hang further down. No prices on them.
  // art: [picture, left %, bottom %, width %, "round" for a round photo]. combo: two things that go together.
  // offer: your real offer, e.g. "Free coffee with 2 hours of pool". It replaces "Try this combo". Leave "" if there is none.
  posters: [
    { kind: "cafe", big: ["Stay", "a while."], side: "Coffee, hot bites and cakes.", color: "#3A2216", ring: "#1B100A", link: "#menu", button: "See the menu",
      art: [["products/cappuccino.webp", 0, 4, 66], ["products/iced-matcha.webp", 64, 0, 35]],
      badge: "Sip + bite", combo: ["Cappuccino", "Corn ribs"], offer: "" },
    { kind: "cafe", big: ["Cake", "o'clock."], side: "Cakes, cupcakes and brownies.", color: "#5A3420", ring: "#1B100A", link: "#menu", button: "See the menu",
      art: [["menu/redvelvet.webp", 0, 6, 58, "round"], ["menu/tiramisu.webp", 53, 0, 45, "round"]],
      badge: "Cake + coffee", combo: ["Red velvet", "Coffee"], offer: "" },
    { kind: "cafe", big: ["Hot", "bites."], side: "Sandwiches, Maggi, fries and corn ribs.", color: "#7A4A1E", ring: "#1B100A", link: "#menu", button: "See the menu",
      art: [["menu/corn.webp", 0, 0, 47, "round"], ["menu/chicken.webp", 40, 8, 58, "round"]],
      badge: "Bite + sip", combo: ["Chicken sandwich", "Iced coffee"], offer: "" },
    { kind: "games", big: ["Book", "the room."], side: "The gaming room, for your group.", color: "#0A2A20", ring: "#0E4A38", link: "https://wa.me/919180601643?text=Hi%2C%20I%20would%20like%20to%20book%20Gaming%20room%20at%20The%20Sacred%20Bean.", button: "Book the room",
      art: [["art/controllers.webp", 19, 2, 62, "round"]],
      badge: "Play + snack", combo: ["Gaming room", "Loaded fries"], offer: "" },
    { kind: "games", big: ["Player", "two."], side: "PS5, side by side.", color: "#0B3A2C", ring: "#0F5C45", link: "https://wa.me/919180601643?text=Hi%2C%20I%20would%20like%20to%20book%20PS5%20at%20The%20Sacred%20Bean.", button: "Book PS5",
      art: [["stock/ps5-glow.webp", 19, 2, 62, "round"]],
      badge: "Play + snack", combo: ["PS5", "Cheese Maggi"], offer: "" },
    { kind: "games", big: ["Roll", "a six."], side: "Ludo at the table, four to a board.", color: "#0E4A38", ring: "#06201A", link: "https://wa.me/919180601643?text=Hi%2C%20I%20would%20like%20to%20book%20Ludo%20at%20The%20Sacred%20Bean.", button: "Book Ludo",
      art: [["art/ludo.svg", 2, 8, 96], ["art/dice.svg", 60, -3, 38]],
      badge: "Play + sip", combo: ["Ludo", "Filter coffee"], offer: "" },
    { kind: "games", big: ["Call", "UNO."], side: "One card left? Say it before they do.", color: "#123F31", ring: "#06201A", link: "https://wa.me/919180601643?text=Hi%2C%20I%20would%20like%20to%20book%20UNO%20at%20The%20Sacred%20Bean.", button: "Book UNO",
      art: [["art/uno.svg", 4, 6, 92]],
      badge: "Play + sip", combo: ["UNO", "Bubble tea"], offer: "" },
    { kind: "games", big: ["Rack", "them up."], side: "Our own full table.", color: "#0B3A2C", ring: "#06201A", link: "https://wa.me/919180601643?text=Hi%2C%20I%20would%20like%20to%20book%20Pool%20at%20The%20Sacred%20Bean.", button: "Book pool",
      art: [["art/pool.svg", 9, 2, 82]],
      badge: "Play + snack", combo: ["Pool", "Cold coffee"], offer: "" }
  ],

  // Photos for the home page strip and the Gallery page. big: true is a wide photo. video plays when tapped.
  reel: [
    { photo: "assets/hero-seating.webp", video: "assets/seating.mp4", label: "Our bench seats", big: true, alt: "Bench and wooden tables against pampas-grass wallpaper" },
    { photo: "assets/counter.webp", label: "Our counter", alt: "Wood-panelled counter hung with a marigold garland" },
    { photo: "assets/hero-room.webp", label: "Our café floor", big: true, alt: "Pool table, counter and tables on the wooden café floor" },
    { photo: "assets/hero-pool.webp", video: "assets/pool-table.mp4", label: "Our pool table", big: true, alt: "Pool table with green cloth" },
    { photo: "assets/sign.webp", label: "Our sign", alt: "Lit sign reading The Sacred Bean in Kannada and English" }
  ],

  // Extra photos and clips that only show on the Gallery page. tall: true is a tall tile.
  galleryExtra: [
    { photo: "assets/hero-friends.webp", label: "Two-player nights", big: true, alt: "Two people holding game controllers in front of a football game" },
    { photo: "assets/products/latte-art-photo.webp", video: "assets/menu-reel.mp4", label: "Our menu reel", tall: true, alt: "Latte art on a cup surrounded by coffee beans" },
    { photo: "assets/intro-poster.webp", video: "assets/intro.mp4", label: "Our intro", big: true, alt: "Lit sign reading The Sacred Bean in Kannada and English" },
    { photo: "assets/stock/ludo.webp", label: "Ludo", alt: "Ludo board covered in counters, dice and cards" },
    { photo: "assets/menu/corn.webp", label: "Corn ribs", alt: "Grilled corn with herbs" },
    { photo: "assets/products/black-coffee-photo.webp", label: "Black coffee", alt: "Glass mug of black coffee" },
    { photo: "assets/menu/redvelvet.webp", label: "Red velvet", alt: "Slice of red velvet cake with cream cheese" },
    { photo: "assets/products/matcha-photo.webp", label: "Iced matcha", alt: "Glass of iced matcha latte" },
    { photo: "assets/menu/tiramisu.webp", label: "Tiramisu", alt: "Square of tiramisu dusted with cocoa" },
    { photo: "assets/stock/latte.webp", label: "Coffee", alt: "Two lattes on a wooden table" },
    { photo: "assets/menu/boba.webp", label: "Bubble tea", alt: "Tall cup of bubble tea with tapioca pearls" }
  ],

  // Your printed menu. Each dish: [photo inside assets or "", name, description, price in rupees, "veg" / "egg" / "nonveg"].
  menu: {
    "Savoury & snacks": [
      ["", "Korean cream cheese bun", "Soft bun with creamy cheese and flavourful filling", 90, "veg"],
      ["menu/fries.webp", "French fries with cheese dip", "Crispy fries with a rich, creamy cheese dip", 80, "veg"],
      ["stock/fries.webp", "Chicken loaded fries", "Golden fries topped with juicy chicken and sauce", 190, "nonveg"],
      ["menu/corn.webp", "Corn ribs", "American corn, roasted with smoky spices", 170, "veg"],
      ["menu/garlic.webp", "Garlic bread with W.S.P.", "Buttery garlic bread with herbs and cheese", 240, "veg"],
      ["menu/sushi.webp", "Sushi", "Delicate rice rolls with fresh fillings", 240, "veg"]
    ],
    "Maggi & sandwiches": [
      ["menu/maggi.webp", "Vegetable Maggi", "Classic Maggi with fresh vegetables and spices", 59, "veg"],
      ["stock/noodles.webp", "Masala Maggi", "Spicy, flavourful Maggi masala style", 59, "veg"],
      ["menu/cheesemaggi.webp", "Cheese Maggi", "Maggi with melted cheese", 79, "veg"],
      ["menu/vegsandwich.webp", "Loaded vegetable sandwich", "Grilled sandwich with fresh veggies and cheese", 120, "veg"],
      ["menu/chicken.webp", "Chicken sandwich", "Grilled sandwich with tender chicken", 160, "nonveg"],
      ["menu/egg.webp", "Egg sandwich", "Classic sandwich with egg and seasonings", 140, "egg"]
    ],
    "Cakes & desserts": [
      ["menu/redvelvet.webp", "Red velvet with cream cheese", "Velvety red sponge with tangy cream cheese frosting", 60, "veg"],
      ["menu/pistachio.webp", "Pistachio cupcake", "Soft cupcake with rich pistachio cream", 70, "veg"],
      ["", "Mini chocolate cupcake", "Moist chocolate cupcake, bite-sized bliss", 30, "veg"],
      ["menu/vanilla.webp", "Mini vanilla cupcake", "Classic vanilla cupcake with creamy frosting", 30, "veg"],
      ["menu/basque.webp", "Basque cheesecake", "Creamy, caramelised burnt cheesecake", 220, "egg"],
      ["", "Dubai chocolate cheesecake", "Luxurious cheesecake with Dubai-style chocolate", 250, "nonveg"],
      ["menu/biscoff.webp", "Biscoff cheesecake", "Creamy cheesecake with Lotus Biscoff spread", 210, "veg"],
      ["", "Plum cake", "Traditional festive plum cake", 190, "veg"],
      ["menu/tiramisu.webp", "Tiramisu", "Classic Italian dessert with coffee and mascarpone", 200, "egg"],
      ["menu/brownies.webp", "Assorted brownie tub", "A delightful mix of rich brownie bites", 240, "veg"]
    ],
    "Coffee, tea & drinks": [
      ["stock/chai.webp", "Tea (all types)", "Classic and flavoured teas, choose your favourite", 30, "veg"],
      ["stock/latte.webp", "Coffee", "Rich and aromatic, the perfect pick-me-up", 30, "veg"],
      ["menu/filter.webp", "Filter coffee", "Authentic Chikmagalur coffee, bold and timeless", 49, "veg"],
      ["stock/iced.webp", "Iced coffee", "Chilled coffee with a refreshing twist", 140, "veg"],
      ["products/cappuccino.webp", "Cappuccino", "Smooth espresso, velvety milk foam", 130, "veg"],
      ["menu/coldcoffee.webp", "Cold coffee", "Chilled coffee with a hint of sweetness", 110, "veg"],
      ["menu/boba.webp", "Bubble tea", "Fun, fruity bubble tea", 180, "veg"],
      ["products/matcha-photo.webp", "Matcha", "Premium green tea, rich in antioxidants", 210, "veg"],
      ["stock/hotchoc.webp", "Ragi hot chocolate", "Nutritious and indulgent hot chocolate", 160, "veg"]
    ]
  },
  // The look of each menu panel: [photo inside assets, background colour].
  menuLook: {
    "Savoury & snacks": ["menu/corn.webp", "#3A2216"],
    "Maggi & sandwiches": ["menu/maggi.webp", "#5A3420"],
    "Cakes & desserts": ["menu/redvelvet.webp", "#4A2A1A"],
    "Coffee, tea & drinks": ["stock/latte.webp", "#2E1A11"]
  },
  // More front page slides. They follow the three "cafe" posters above, which makes ten in all.
  frontSlides: [
    { big: ["Filter", "coffee."], side: "Bold Chikmagalur coffee, made to linger over.", color: "#2E1A11", ring: "#1B100A", link: "#menu", button: "See the menu",
      art: [["stock/latte.webp", 0, 0, 47, "round"], ["menu/filter.webp", 40, 8, 58, "round"]] },
    { big: ["Maggi", "time."], side: "Vegetable, masala or cheese.", color: "#4A2A1A", ring: "#1B100A", link: "#menu", button: "See the menu",
      art: [["menu/maggi.webp", 0, 6, 58, "round"], ["stock/noodles.webp", 53, 0, 45, "round"]] },
    { big: ["Cool", "down."], side: "Bubble tea, iced coffee and cold coffee.", color: "#6B3F1D", ring: "#1B100A", link: "#menu", button: "See the menu",
      art: [["stock/iced.webp", 0, 0, 47, "round"], ["menu/boba.webp", 40, 8, 58, "round"]] },
    { big: ["Fries", "first."], side: "With cheese dip, or loaded with chicken.", color: "#33200F", ring: "#1B100A", link: "#menu", button: "See the menu",
      art: [["stock/fries.webp", 0, 6, 58, "round"], ["menu/fries.webp", 53, 0, 45, "round"]] },
    { big: ["Tiny", "treats."], side: "Pistachio, chocolate and vanilla cupcakes.", color: "#5A3420", ring: "#1B100A", link: "#menu", button: "See the menu",
      art: [["menu/pistachio.webp", 0, 0, 47, "round"], ["menu/vanilla.webp", 40, 8, 58, "round"]] },
    { big: ["Garlic", "bread."], side: "Buttery, with herbs and cheese.", color: "#2E1A11", ring: "#1B100A", link: "#menu", button: "See the menu",
      art: [["menu/garlic.webp", 0, 6, 58, "round"], ["menu/corn.webp", 53, 0, 45, "round"]] },
    { big: ["Say", "cheese."], side: "Cheesecakes, and a tub of brownies.", color: "#7A4A1E", ring: "#1B100A", link: "#menu", button: "See the menu",
      art: [["menu/brownies.webp", 0, 0, 47, "round"], ["menu/biscoff.webp", 40, 8, 58, "round"]] }
  ],

  // The ten round photos on the front page, by dish name. The first five go on the left.
  frontPlates: ["French fries with cheese dip", "Pistachio cupcake", "Filter coffee", "Garlic bread with W.S.P.", "Biscoff cheesecake", "Bubble tea", "Vegetable Maggi", "Mini vanilla cupcake", "Assorted brownie tub", "Cold coffee"],
  // Dishes on the home page, by name.
  homeDishes: ["Cappuccino", "Chicken loaded fries", "Red velvet with cream cheese", "Bubble tea", "Corn ribs", "Tiramisu", "Vegetable Maggi", "Filter coffee"]
};
