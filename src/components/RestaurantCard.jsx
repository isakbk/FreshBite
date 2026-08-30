import { Link } from "react-router-dom";

export default function RestaurantCard({ restaurant }) {
  return (
    <div className="restaurant-card">
      <img src={restaurant.image} alt={restaurant.name} />

      <div className="restaurant-content">
        <div className="restaurant-rating">
          ⭐ {restaurant.rating}
        </div>

        <h3>{restaurant.name}</h3>

        <p>{restaurant.cuisine}</p>

        <small>{restaurant.description}</small>

        <div className="restaurant-bottom">
          <span>{restaurant.price}</span>

          <Link
            to={`/menu?restaurant=${restaurant.id}`}
            className="view-menu"
          >
            View Menu
          </Link>
        </div>
      </div>
    </div>
  );
}