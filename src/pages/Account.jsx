import { Link } from "react-router-dom";

export default function Account() {
  const user =
    JSON.parse(localStorage.getItem("freshbite-user"));

  const orders =
    JSON.parse(
      localStorage.getItem("freshbite-orders")
    ) || [];

  const logout = () => {
    localStorage.removeItem("freshbite-user");
    window.location.href = "/";
  };

  if (!user) {
    return (
      <section className="empty-page">
        <div>
          <div className="empty-icon">👤</div>

          <h1>Please Login</h1>

          <p>
            Login to see your profile and orders.
          </p>

          <Link to="/login" className="primary-button">
            Login
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="account-header">
        <div className="avatar">
          {user.name?.charAt(0).toUpperCase()}
        </div>

        <div>
          <span>WELCOME BACK</span>
          <h1>{user.name}</h1>
          <p>{user.email}</p>
        </div>

        <button
          className="logout-button"
          onClick={logout}
        >
          Logout
        </button>
      </div>

      <div className="account-grid">
        <div className="account-card">
          <span>📦</span>
          <strong>{orders.length}</strong>
          <p>Total Orders</p>
        </div>

        <div className="account-card">
          <span>❤️</span>
          <strong>Wishlist</strong>
          <p>Favorite Foods</p>
        </div>

        <div className="account-card">
          <span>📍</span>
          <strong>Addresses</strong>
          <p>Saved Addresses</p>
        </div>
      </div>

      <div className="orders-section">
        <h2>Order History</h2>

        {orders.length === 0 ? (
          <div className="empty">
            No orders yet.
          </div>
        ) : (
          orders
            .slice()
            .reverse()
            .map((order) => (
              <div className="order-card" key={order.id}>
                <div>
                  <strong>Order #{order.id}</strong>
                  <p>{order.date}</p>
                </div>

                <span className="order-status">
                  {order.status}
                </span>

                <strong>₹{order.total}</strong>
              </div>
            ))
        )}
      </div>
    </section>
  );
}