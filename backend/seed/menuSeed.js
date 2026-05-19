const MenuItem = require("../models/MenuItem");

const starterMenu = [
  {
    name: "Black Garlic Tonkotsu",
    category: "Ramen Bowls",
    price: 15.99,
    img: "/images/black-garlic-tonkotsu.jpg",
    desc: "18-hour pork bone broth with roasted garlic oil, chashu, soft egg, and scallions.",
  },
  {
    name: "Spicy Miso Ramen",
    category: "Ramen Bowls",
    price: 14.49,
    img: "/images/spicy-miso-ramen.jpg",
    desc: "Red miso blend with chili threads, corn, bamboo shoots, and soft-boiled egg.",
  },
  {
    name: "Shoyu Ramen",
    category: "Ramen Bowls",
    price: 13.99,
    img: "/images/shoyu-ramen.jpg",
    desc: "Classic soy sauce broth with chashu, nori, bamboo shoots, and scallions.",
  },
  {
    name: "Vegetarian Ramen",
    category: "Ramen Bowls",
    price: 12.99,
    img: "/images/vegetarian-ramen.jpg",
    desc: "Savory vegetable broth with tofu, corn, mushrooms, and spinach.",
  },
  {
    name: "Chicken Gyoza",
    category: "Small Plates",
    price: 7.99,
    img: "/images/chicken-gyoza.png",
    desc: "Pan-fried dumplings served with soy-vinegar dipping sauce.",
  },
  {
    name: "Edamame",
    category: "Small Plates",
    price: 5.99,
    img: "/images/edamame.jpg",
    desc: "Steamed young soybeans lightly salted.",
  },
  {
    name: "Takoyaki",
    category: "Small Plates",
    price: 8.99,
    img: "/images/takoyaki.png",
    desc: "Octopus balls drizzled with takoyaki sauce, mayo, and bonito flakes.",
  },
  {
    name: "Mochi Ice Cream",
    category: "Desserts",
    price: 6.49,
    img: "/images/mochi-ice-cream.jpg",
    desc: "Assorted flavors: matcha, red bean, mango, strawberry.",
  },
  {
    name: "Dorayaki",
    category: "Desserts",
    price: 5.49,
    img: "/images/dorayaki.jpg",
    desc: "Sweet pancake sandwich filled with red bean paste.",
  },
];

async function seedMenuItems() {
  const existingCount = await MenuItem.countDocuments();

  if (existingCount === 0) {
    await MenuItem.insertMany(starterMenu);
    console.log("Starter menu seeded");
  }
}

module.exports = seedMenuItems;
