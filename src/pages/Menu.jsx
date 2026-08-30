import { useSearchParams } from "react-router-dom";
import { useState } from "react";
import { foods } from "../data/foodData";
import FoodCard from "../components/FoodCard";

export default function Menu() {
  const [searchParams] = useSearchParams();

  const initialCategory =
    searchParams.get("category") || "All";

  const restaurantId = searchParams.get("restaurant");

  const [category, setCategory] =
    useState(initialCategory);

  const [type, setType] = useState("All");

  const [search, setSearch] = useState("");

  const filteredFoods = foods.filter((food) => {
    const categoryMatch =
      category === "All" || food.category === category;

    const typeMatch =
      type === "All" || food.type === type;

    const searchMatch =
      food.name.toLowerCase().includes(
        search.toLowerCase()
      );

    const restaurantMatch =
      !restaurantId ||
      food.restaurantId === Number(restaurantId);

    return (
      categoryMatch &&
      typeMatch &&
      searchMatch &&
      restaurantMatch
    );
  });

  return (
    <section className="page-section">
      <div className="page-title">
        <span>FRESH & DELICIOUS</span>
        <h1>Our Menu</h1>
        <p>Choose your favorite food and add it to your cart.</p>
      </div>

      <div className="menu-controls">
        <input
          type="text"
          placeholder="🔍 Search food..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Indian">Indian</option>
          <option value="Italian">Italian</option>
          <option value="American">American</option>
          <option value="Healthy">Healthy</option>
        </select>

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="All">All Food</option>
          <option value="Veg">Veg</option>
          <option value="Non-Veg">Non-Veg</option>
          <option value="Vegan">Vegan</option>
        </select>
      </div>

      <div className="food-grid">
        {filteredFoods.map((food) => (
          <FoodCard key={food.id} food={food} />
        ))}
      </div>

      {filteredFoods.length === 0 && (
        <div className="empty">
          😔 No food found.
        </div>
      )}
    </section>
  );
}