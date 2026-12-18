/* Menu15 Las Vegas restaurants. One entry per restaurant. This file is public: listing details only. */
window.MENU15_RESTAURANTS = [
  {
    id: "local-kitchen",
    name: "The Local Kitchen",
    cuisine: "Italian",
    area: "South Las Vegas",
    tier: "$$",
    photo: "green-chile-enchiladas.jpg",
    phone: "+17025550101",
    street: "12300 Las Vegas Blvd S",
    city: "Henderson, NV 89044",
    crossStreets: "Las Vegas Blvd & St. Rose Pkwy",
    lat: 35.9650723,
    lng: -115.1679801,
    hours: {"mon":"11:00-22:00","tue":"11:00-22:00","wed":"11:00-22:00","thu":"11:00-22:00","fri":"11:00-01:00","sat":"11:00-01:00","sun":"11:00-22:00"},
    happy: "Monday to Friday, 3 to 6 PM",
    perk: "Free cannoli with any entr\u00e9e, Monday to Wednesday. Mention Menu15.",
    website: "https://example.com/menu",
    reviews: "https://www.google.com/maps/",
    buttons: [{"label":"Order Online","url":"https://www.doordash.com/"},{"label":"Reservations","url":"https://www.opentable.com/"}],
    services: ["Dine-in","Pickup","Delivery","Catering"],
    amenities: ["Patio seating","Free parking","Family-friendly","Dog-friendly patio"],
    about: "A neighborhood kitchen serving handmade pasta, wood-fired favorites, and comforting classics. Join us for a casual dinner, takeout on busy nights, or a relaxed evening on our dog-friendly patio.",
    menu: [
      { title: "Antipasti", items: [
        ["Bruschetta",11,"Toasted bread, tomatoes, basil, garlic","Vegan"],
        ["Burrata",16,"Burrata, heirloom tomatoes, basil oil","Vegetarian"],
        ["Calamari Fritti",17,"Fried calamari, lemon, marinara"],
        ["Arancini",13,"Risotto balls, mozzarella, tomato sauce","Vegetarian"],
        ["Caesar Salad",12,"Romaine, Parmesan, anchovy dressing, croutons"],
        ["Minestrone",10,"Vegetable broth, beans, pasta, seasonal vegetables","Vegan"]
      ] },
      { title: "Pasta & Pizza", items: [
        ["Spaghetti Bolognese",23,"Beef and pork rag\u00f9, tomato, Parmesan"],
        ["Fettuccine Alfredo",21,"Egg pasta, cream, Parmesan","Vegetarian"],
        ["Penne Arrabbiata",20,"Tomato, garlic, red pepper flakes","Vegan"],
        ["Mushroom Ravioli",24,"Ricotta-filled pasta, mushrooms, sage butter","Vegetarian"],
        ["Margherita Pizza",19,"Tomato, mozzarella, basil","Vegetarian"],
        ["Sausage & Peppers Pizza",22,"Italian sausage, peppers, mozzarella"]
      ] },
      { title: "Entr\u00e9es & Sweets", items: [
        ["Chicken Piccata",26,"Chicken breast, lemon-caper butter, potatoes"],
        ["Eggplant Parmesan",23,"Breaded eggplant, marinara, mozzarella","Vegetarian"],
        ["Salmon al Limone",29,"Salmon, lemon, roasted asparagus","Gluten-Free"],
        ["Tiramisu",11,"Espresso-soaked ladyfingers, mascarpone","Vegetarian"],
        ["Panna Cotta",10,"Vanilla cream, berry compote","Vegetarian","Gluten-Free"],
        ["Cannoli",10,"Crisp pastry shells, sweet ricotta, chocolate","Vegetarian"]
      ] }
    ]
  },
  {
    id: "saguaro-table",
    name: "Saguaro Table",
    cuisine: "Mexican",
    area: "South Las Vegas",
    tier: "$$",
    photo: "chickpea-power-bowl.jpg",
    phone: "+17025550102",
    street: "87 Japonica Ave",
    city: "Las Vegas, NV 89183",
    crossStreets: "Las Vegas Blvd & Silverado Ranch Blvd",
    lat: 35.9797597,
    lng: -115.1688127,
    hours: {"mon":"11:00-22:00","tue":"11:00-22:00","wed":"11:00-22:00","thu":"11:00-22:00","fri":"11:00-22:00","sat":"11:00-22:00","sun":"11:00-22:00"},
    happy: "Monday to Friday, 3 to 6 PM",
    buttons: [{"label":"Order Online","url":"https://www.doordash.com/"},{"label":"Reservations","url":"https://www.opentable.com/"}],
    services: ["Dine-in","Pickup","Delivery"],
    amenities: ["Outdoor seating","Full bar","Free parking","Family-friendly"],
    menu: [
      { title: "Starters", items: [
        ["Chips & Salsa",8,"House salsa, tortilla chips"],
        ["Street Corn",9,"Lime, cotija, chile"]
      ] },
      { title: "Tacos & Bowls", items: [
        ["Chicken Tacos",14,"Grilled chicken, onion, cilantro"],
        ["Carnitas Bowl",16,"Rice, beans, slow-cooked pork"]
      ] },
      { title: "Desserts", items: [
        ["Churros",8,"Cinnamon sugar"],
        ["Flan",9,"Caramel custard"]
      ] }
    ]
  },
  {
    id: "morning-table",
    name: "Morning Table",
    cuisine: "Cafe",
    area: "West Henderson",
    tier: "$",
    photo: "protein-pancakes.jpg",
    phone: "+17025550103",
    street: "3610 Sunridge Hts Pkwy, Ste 100",
    city: "Henderson, NV 89052",
    crossStreets: "Sunridge Heights Pkwy & Eastern Ave",
    lat: 35.9778355,
    lng: -115.1486076,
    hours: {"mon":"07:00-15:00","tue":"07:00-15:00","wed":"07:00-15:00","thu":"07:00-15:00","fri":"07:00-15:00","sat":"07:00-15:00","sun":"07:00-15:00"},
    buttons: [{"label":"Order Ahead","url":"https://www.doordash.com/"},{"label":"Instagram","url":"https://www.instagram.com/"}],
    services: ["Dine-in","Pickup"],
    amenities: ["Free Wi-Fi","Outdoor seating","Free parking","Wheelchair accessible"],
    menu: [
      { title: "Breakfast", items: [
        ["Avocado Toast",12,"Sourdough, avocado, lemon"],
        ["Breakfast Sandwich",11,"Egg, cheddar, brioche"]
      ] },
      { title: "Lunch", items: [
        ["Turkey Sandwich",14,"Turkey, greens, mustard"],
        ["Garden Salad",12,"Seasonal greens, vinaigrette"]
      ] },
      { title: "Coffee & Sweets", items: [
        ["Latte",5,"Espresso, steamed milk"],
        ["Blueberry Muffin",4,"Baked in house"]
      ] }
    ]
  },
  {
    id: "juniper-grill",
    name: "Juniper Grill",
    cuisine: "American",
    area: "Southern Highlands",
    tier: "$$",
    photo: "bbq-pulled-pork.jpg",
    phone: "+17025550104",
    street: "10550 Southern Highlands Pkwy",
    city: "Las Vegas, NV 89141",
    crossStreets: "Southern Highlands Pkwy & Cactus Ave",
    lat: 35.9974346,
    lng: -115.2056997,
    hours: {"mon":"11:00-21:00","tue":"11:00-21:00","wed":"11:00-21:00","thu":"11:00-21:00","fri":"11:00-23:00","sat":"11:00-23:00","sun":"11:00-21:00"},
    happy: "Daily, 3 to 5 PM",
    buttons: [{"label":"Order Online","url":"https://www.doordash.com/"},{"label":"Reservations","url":"https://www.opentable.com/"}],
    services: ["Dine-in","Pickup","Delivery"],
    amenities: ["Patio seating","Full bar","Free parking","TVs for sports"],
    menu: [
      { title: "Starters", items: [
        ["Crispy Chicken Wings",14,"Choice of buffalo or barbecue sauce"],
        ["Loaded Fries",12,"Cheddar, bacon, green onions, ranch"],
        ["Grilled Street Corn",9,"Butter, Parmesan, smoked paprika"],
        ["House Salad",10,"Mixed greens, cucumber, tomatoes","Vegetarian"]
      ] },
      { title: "Burgers & Sandwiches", items: [
        ["Juniper Burger",17,"Beef patty, cheddar, lettuce, house sauce"],
        ["Smokehouse Burger",19,"Bacon, smoked cheddar, barbecue sauce"],
        ["Pulled Pork Sandwich",16,"Slow-cooked pork, coleslaw, brioche"],
        ["Grilled Chicken Sandwich",16,"Chicken breast, avocado, garlic aioli"]
      ] },
      { title: "Entr\u00e9es", items: [
        ["Grilled Salmon",26,"Seasonal vegetables, roasted potatoes"],
        ["New York Strip",32,"Garlic butter, mashed potatoes"],
        ["Barbecue Ribs",28,"Slow-cooked ribs, fries, coleslaw"],
        ["Roasted Vegetable Bowl",17,"Seasonal vegetables, rice, herb dressing","Vegan"]
      ] }
    ]
  }
];
