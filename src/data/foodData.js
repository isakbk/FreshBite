export const restaurants = [
  {
    id: 1,
    name: "Spice Garden",
    cuisine: "Indian",
    rating: 4.8,
    price: "₹₹",
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800",
    description: "Authentic Indian flavors made fresh every day.",
  },
  {
    id: 2,
    name: "Pizza Palace",
    cuisine: "Italian",
    rating: 4.7,
    price: "₹₹",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800",
    description: "Delicious Italian pizzas with fresh ingredients.",
  },
  {
    id: 3,
    name: "Burger House",
    cuisine: "American",
    rating: 4.6,
    price: "₹",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
    description: "Juicy burgers, crispy fries and refreshing drinks.",
  },
  {
    id: 4,
    name: "Green Bowl",
    cuisine: "Healthy",
    rating: 4.9,
    price: "₹₹",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
    description: "Healthy, fresh and nutritious meals.",
  },
];

export const foods = [
  {
    id: 1,
    restaurantId: 1,
    name: "Butter Chicken",
    category: "Indian",
    price: 280,
    rating: 4.9,
    type: "Non-Veg",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800",
    description:
      "Creamy and delicious butter chicken cooked with tomato, butter and aromatic spices.",
    ingredients: ["Chicken", "Tomato", "Butter", "Cream", "Indian Spices"],
    nutrition: "520 Calories",
  },
  {
    id: 2,
    restaurantId: 1,
    name: "Paneer Tikka",
    category: "Indian",
    price: 220,
    rating: 4.8,
    type: "Veg",
    image:
      "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=800",
    description:
      "Soft paneer marinated with spices and grilled to perfection.",
    ingredients: ["Paneer", "Capsicum", "Onion", "Yogurt", "Spices"],
    nutrition: "380 Calories",
  },
  {
    id: 3,
    restaurantId: 2,
    name: "Margherita Pizza",
    category: "Italian",
    price: 299,
    rating: 4.7,
    type: "Veg",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800",
    description:
      "Classic pizza topped with tomato sauce, mozzarella and fresh basil.",
    ingredients: ["Flour", "Tomato", "Mozzarella", "Basil"],
    nutrition: "650 Calories",
  },
  {
    id: 4,
    restaurantId: 2,
    name: "Chicken Pizza",
    category: "Italian",
    price: 399,
    rating: 4.8,
    type: "Non-Veg",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800",
    description: "Cheesy pizza loaded with delicious grilled chicken.",
    ingredients: ["Flour", "Chicken", "Cheese", "Tomato Sauce"],
    nutrition: "720 Calories",
  },
  {
    id: 5,
    restaurantId: 3,
    name: "Classic Burger",
    category: "American",
    price: 199,
    rating: 4.6,
    type: "Non-Veg",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
    description:
      "Juicy chicken patty with lettuce, tomato, cheese and special sauce.",
    ingredients: ["Chicken", "Cheese", "Lettuce", "Tomato", "Bun"],
    nutrition: "590 Calories",
  },
  {
    id: 6,
    restaurantId: 3,
    name: "Veggie Burger",
    category: "American",
    price: 169,
    rating: 4.5,
    type: "Veg",
    image:
      "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=800",
    description: "Crispy vegetable patty with fresh vegetables.",
    ingredients: ["Vegetable Patty", "Lettuce", "Tomato", "Bun"],
    nutrition: "450 Calories",
  },
  {
    id: 7,
    restaurantId: 4,
    name: "Avocado Salad",
    category: "Healthy",
    price: 249,
    rating: 4.9,
    type: "Vegan",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
    description: "Fresh avocado salad packed with healthy vegetables.",
    ingredients: ["Avocado", "Lettuce", "Tomato", "Cucumber"],
    nutrition: "280 Calories",
  },
  {
    id: 8,
    restaurantId: 4,
    name: "Buddha Bowl",
    category: "Healthy",
    price: 299,
    rating: 4.8,
    type: "Vegan",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800",
    description: "Nutritious bowl filled with vegetables, grains and avocado.",
    ingredients: ["Rice", "Avocado", "Vegetables", "Beans"],
    nutrition: "420 Calories",
  },
];