import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function FoodCard({ food }) {
  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useCart();

  return (
    <div className="food-card">
      <div className="food-image-container">
        <img src={food.image} alt={food.name} />

        <button
          className="wishlist-button"
          onClick={() => toggleWishlist(food)}
        >
          {isWishlisted(food.id) ? "❤️" : "♡"}
        </button>
      </div>

      <div className="food-content">
        <div className="food-top">
          <span className={`food-type ${food.type.toLowerCase()}`}>
            {food.type}
          </span>

          <span>⭐ {food.rating}</span>
        </div>

        <h3>{food.name}</h3>

        <p>{food.description}</p>

        <div className="food-bottom">
          <strong>₹{food.price}</strong>

          <button
            className="add-button"
            onClick={() => addToCart(food)}
          >
            + Add
          </button>
        </div>

        <Link
          to={`/product/${food.id}`}
          className="details-link"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
}