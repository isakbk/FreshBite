import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const navigate = useNavigate();

  const {
    cart,
    cartTotal,
  } = useCart();

  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    payment: "Cash on Delivery",
    time: "30-40 minutes",
  });

  const delivery = cartTotal > 500 ? 0 : 40;
  const tax = Math.round(cartTotal * 0.05);

  const total =
    cartTotal + delivery + tax - discount;

  const applyCoupon = () => {
    if (coupon.toUpperCase() === "FRESH20") {
      setDiscount(Math.round(cartTotal * 0.2));
      alert("Coupon applied! 20% discount added.");
    } else {
      setDiscount(0);
      alert("Invalid coupon code.");
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const placeOrder = (e) => {
    e.preventDefault();

    if (!form.name || !form.phone || !form.address) {
      alert("Please fill all required fields.");
      return;
    }

    const order = {
      id: "FB" + Date.now(),
      customer: form,
      items: cart,
      total,
      date: new Date().toLocaleString(),
      status: "Preparing",
    };

    const previousOrders =
      JSON.parse(localStorage.getItem("freshbite-orders")) || [];

    localStorage.setItem(
      "freshbite-orders",
      JSON.stringify([...previousOrders, order])
    );

    localStorage.removeItem("freshbite-cart");

    alert("🎉 Order placed successfully!");

    window.location.href = "/account";
  };

  if (cart.length === 0) {
    return (
      <div className="empty">
        Your cart is empty.
      </div>
    );
  }

  return (
    <section className="page-section">
      <div className="page-title">
        <span>ALMOST THERE</span>
        <h1>Checkout</h1>
      </div>

      <div className="checkout-layout">
        <form
          className="checkout-form"
          onSubmit={placeOrder}
        >
          <h2>Delivery Information</h2>

          <label>Full Name *</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />

          <label>Phone Number *</label>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
          />

          <label>Delivery Address *</label>
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Enter your complete address"
          />

          <label>City</label>
          <input
            name="city"
            value={form.city}
            onChange={handleChange}
            placeholder="Enter city"
          />

          <h2>Delivery Time</h2>

          <select
            name="time"
            value={form.time}
            onChange={handleChange}
          >
            <option>20-30 minutes</option>
            <option>30-40 minutes</option>
            <option>40-50 minutes</option>
            <option>50-60 minutes</option>
          </select>

          <h2>Payment Method</h2>

          <select
            name="payment"
            value={form.payment}
            onChange={handleChange}
          >
            <option>Cash on Delivery</option>
            <option>UPI</option>
            <option>Credit / Debit Card</option>
          </select>

          <button
            type="submit"
            className="primary-button full"
          >
            Place Order • ₹{total}
          </button>
        </form>

        <div className="order-summary">
          <h2>Your Order</h2>

          {cart.map((item) => (
            <div className="summary-item" key={item.id}>
              <span>
                {item.name} × {item.quantity}
              </span>

              <strong>
                ₹{item.price * item.quantity}
              </strong>
            </div>
          ))}

          <hr />

          <div>
            <span>Subtotal</span>
            <strong>₹{cartTotal}</strong>
          </div>

          <div>
            <span>Delivery</span>
            <strong>
              {delivery === 0
                ? "FREE"
                : `₹${delivery}`}
            </strong>
          </div>

          <div>
            <span>Tax</span>
            <strong>₹{tax}</strong>
          </div>

          <div className="coupon">
            <input
              value={coupon}
              onChange={(e) =>
                setCoupon(e.target.value)
              }
              placeholder="Coupon code"
            />

            <button
              type="button"
              onClick={applyCoupon}
            >
              Apply
            </button>
          </div>

          {discount > 0 && (
            <div className="discount">
              <span>Discount</span>
              <strong>-₹{discount}</strong>
            </div>
          )}

          <hr />

          <div className="total">
            <span>Total</span>
            <strong>₹{total}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}