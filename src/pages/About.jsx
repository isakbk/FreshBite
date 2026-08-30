export default function About() {
  return (
    <section className="about-page">
      <div className="page-title">
        <span>OUR STORY</span>
        <h1>About FreshBite</h1>
        <p>
          Making delicious food accessible to everyone.
        </p>
      </div>

      <div className="about-content">
        <img
          src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1000"
          alt="Restaurant"
        />

        <div>
          <span>WHO WE ARE</span>

          <h2>
            Food made with love,
            <br />
            delivered with care.
          </h2>

          <p>
            FreshBite is a modern online food ordering
            platform created to connect food lovers with
            amazing restaurants.
          </p>

          <p>
            Our goal is simple — make ordering delicious
            food fast, easy and enjoyable.
          </p>

          <div className="about-stats">
            <div>
              <strong>50+</strong>
              <span>Restaurants</span>
            </div>

            <div>
              <strong>10K+</strong>
              <span>Happy Customers</span>
            </div>

            <div>
              <strong>25K+</strong>
              <span>Orders Delivered</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}