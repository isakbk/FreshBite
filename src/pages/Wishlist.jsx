import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import FoodCard from "../components/FoodCard";

export default function Wishlist() {
  const { wishlist } = useCart();

  return (
    <section className="page-section">
      <div className="page-title">
        <span>YOUR FAVORITES</span>
        <h1>Wishlist ❤️</h1>
        <p>Your favorite dishes in one place.</p>
      </div>

      {wishlist.length === 0 ? (
        <div className="empty">
          <h2>Your wishlist is empty.</h2>

          <Link
            to="/menu"
            className="primary-button"
          >
            Explore Menu
          </Link>
        </div>
      ) : (
        <div className="food-grid">
          {wishlist.map((food) => (
            <FoodCard
              key={food.id}
              food={food}
            />
          ))}
        </div>
      )}
    </section>
  );
}