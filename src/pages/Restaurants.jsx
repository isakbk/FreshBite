import { useState } from "react";
import { restaurants } from "../data/foodData";
import RestaurantCard from "../components/RestaurantCard";

export default function Restaurants() {
  const [cuisine, setCuisine] = useState("All");
  const [rating, setRating] = useState("All");
  const [price, setPrice] = useState("All");

  const filteredRestaurants = restaurants.filter((restaurant) => {
    const cuisineMatch =
      cuisine === "All" || restaurant.cuisine === cuisine;

    const ratingMatch =
      rating === "All" ||
      restaurant.rating >= Number(rating);

    const priceMatch =
      price === "All" || restaurant.price === price;

    return cuisineMatch && ratingMatch && priceMatch;
  });

  return (
    <section className="page-section">
      <div className="page-title">
        <span>DISCOVER</span>
        <h1>Restaurants</h1>
        <p>Find the perfect restaurant for your next meal.</p>
      </div>

      <div className="filters">
        <select
          value={cuisine}
          onChange={(e) => setCuisine(e.target.value)}
        >
          <option value="All">All Cuisines</option>
          <option value="Indian">Indian</option>
          <option value="Italian">Italian</option>
          <option value="American">American</option>
          <option value="Healthy">Healthy</option>
        </select>

        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        >
          <option value="All">Any Rating</option>
          <option value="4.5">4.5+</option>
          <option value="4.7">4.7+</option>
          <option value="4.8">4.8+</option>
        </select>

        <select
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        >
          <option value="All">Any Price</option>
          <option value="₹">₹</option>
          <option value="₹₹">₹₹</option>
          <option value="₹₹₹">₹₹₹</option>
        </select>
      </div>

      <div className="restaurant-grid">
        {filteredRestaurants.map((restaurant) => (
          <RestaurantCard
            key={restaurant.id}
            restaurant={restaurant}
          />
        ))}
      </div>
    </section>
  );
}