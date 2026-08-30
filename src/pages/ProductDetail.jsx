import { useParams, Link } from "react-router-dom";
import { foods } from "../data/foodData";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();

  const food = foods.find(
    (item) => item.id === Number(id)
  );

  const { addToCart } = useCart();

  if (!food) {
    return (
      <div className="empty">
        Food item not found.
      </div>
    );
  }

  return (
    <section className="product-detail">
      <div className="product-image">
        <img src={food.image} alt={food.name} />
      </div>

      <div className="product-info">
        <span className={`food-type ${food.type.toLowerCase()}`}>
          {food.type}
        </span>

        <h1>{food.name}</h1>

        <div className="product-rating">
          ⭐ {food.rating} / 5
        </div>

        <h2>₹{food.price}</h2>

        <p>{food.description}</p>

        <h3>Ingredients</h3>

        <div className="ingredients">
          {food.ingredients.map((ingredient) => (
            <span key={ingredient}>{ingredient}</span>
          ))}
        </div>

        <h3>Nutrition</h3>

        <p>🔥 {food.nutrition}</p>

        <button
          className="primary-button"
          onClick={() => addToCart(food)}
        >
          🛒 Add to Cart
        </button>

        <Link to="/menu" className="back-link">
          ← Back to Menu
        </Link>
      </div>
    </section>
  );
}