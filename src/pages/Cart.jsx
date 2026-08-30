import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const {
    cart,
    cartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  const delivery = cartTotal > 500 ? 0 : 40;
  const tax = Math.round(cartTotal * 0.05);
  const total = cartTotal + delivery + tax;

  if (cart.length === 0) {
    return (
      <section className="empty-page">
        <div>
          <div className="empty-icon">🛒</div>
          <h1>Your cart is empty</h1>
          <p>Add some delicious food to your cart.</p>

          <Link to="/menu" className="primary-button">
            Browse Menu
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="page-title">
        <span>YOUR ORDER</span>
        <h1>Shopping Cart</h1>
      </div>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>

                <div className="quantity">
                  <button
                    onClick={() =>
                      decreaseQuantity(item.id)
                    }
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      increaseQuantity(item.id)
                    }
                  >
                    +
                  </button>
                </div>
              </div>

              <strong>
                ₹{item.price * item.quantity}
              </strong>

              <button
                className="remove-button"
                onClick={() =>
                  removeFromCart(item.id)
                }
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <div className="order-summary">
          <h2>Order Summary</h2>

          <div>
            <span>Subtotal</span>
            <strong>₹{cartTotal}</strong>
          </div>

          <div>
            <span>Delivery</span>
            <strong>
              {delivery === 0 ? "FREE" : `₹${delivery}`}
            </strong>
          </div>

          <div>
            <span>Tax</span>
            <strong>₹{tax}</strong>
          </div>

          <hr />

          <div className="total">
            <span>Total</span>
            <strong>₹{total}</strong>
          </div>

          <Link
            to="/checkout"
            className="primary-button full"
          >
            Proceed to Checkout →
          </Link>
        </div>
      </div>
    </section>
  );
}