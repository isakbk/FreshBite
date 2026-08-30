import { Link } from "react-router-dom";
import { restaurants, foods } from "../data/foodData";
import RestaurantCard from "../components/RestaurantCard";
import FoodCard from "../components/FoodCard";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">🔥 Delicious food, delivered fast</span>

          <h1>
            Your favorite food,
            <br />
            <span>delivered fresh.</span>
          </h1>

          <p>
            Discover amazing restaurants and enjoy delicious
            meals delivered straight to your doorstep.
          </p>

          <div className="hero-buttons">
            <Link to="/menu" className="primary-button">
              Order Now →
            </Link>

            <Link to="/restaurants" className="secondary-button">
              Explore Restaurants
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <strong>500+</strong>
              <span>Food Items</span>
            </div>

            <div>
              <strong>50+</strong>
              <span>Restaurants</span>
            </div>

            <div>
              <strong>4.8⭐</strong>
              <span>Average Rating</span>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1000"
            alt="Delicious food"
          />
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span>DISCOVER</span>
            <h2>Popular Restaurants</h2>
          </div>

          <Link to="/restaurants">View All →</Link>
        </div>

        <div className="restaurant-grid">
          {restaurants.slice(0, 4).map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
            />
          ))}
        </div>
      </section>

      <section className="category-section">
        <div className="section-heading center">
          <div>
            <span>WHAT ARE YOU CRAVING?</span>
            <h2>Explore Categories</h2>
          </div>
        </div>

        <div className="categories">
          <Link to="/menu?category=Indian">
            <div>🍛</div>
            <span>Indian</span>
          </Link>

          <Link to="/menu?category=Italian">
            <div>🍕</div>
            <span>Italian</span>
          </Link>

          <Link to="/menu?category=American">
            <div>🍔</div>
            <span>American</span>
          </Link>

          <Link to="/menu?category=Healthy">
            <div>🥗</div>
            <span>Healthy</span>
          </Link>

          <Link to="/menu">
            <div>🍰</div>
            <span>Desserts</span>
          </Link>

          <Link to="/menu">
            <div>🥤</div>
            <span>Drinks</span>
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span>OUR FAVORITES</span>
            <h2>Featured Dishes</h2>
          </div>

          <Link to="/menu">View All →</Link>
        </div>

        <div className="food-grid">
          {foods.slice(0, 4).map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>
      </section>

      <section className="offer">
        <div>
          <span>LIMITED TIME OFFER</span>
          <h2>Get 20% OFF your first order!</h2>
          <p>
            Use coupon code <strong>FRESH20</strong> at checkout.
          </p>

          <Link to="/menu" className="primary-button">
            Order Now
          </Link>
        </div>

        <div className="offer-icon">🍕</div>
      </section>
    </>
  );
}