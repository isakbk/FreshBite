import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const submit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      alert("Please fill all fields.");
      return;
    }

    alert(
      "Thank you! Your message has been submitted."
    );

    setForm({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <section className="contact-page">
      <div className="page-title">
        <span>GET IN TOUCH</span>
        <h1>Contact Us</h1>
        <p>We would love to hear from you.</p>
      </div>

      <div className="contact-layout">
        <div className="contact-info">
          <div>
            <span>📍</span>
            <div>
              <h3>Address</h3>
              <p>FreshBite Street, India</p>
            </div>
          </div>

          <div>
            <span>📞</span>
            <div>
              <h3>Phone</h3>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div>
            <span>📧</span>
            <div>
              <h3>Email</h3>
              <p>hello@freshbite.com</p>
            </div>
          </div>

          <div>
            <span>🕐</span>
            <div>
              <h3>Opening Hours</h3>
              <p>10:00 AM - 11:00 PM</p>
            </div>
          </div>
        </div>

        <form
          className="contact-form"
          onSubmit={submit}
        >
          <input
            placeholder="Your Name"
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
          />

          <input
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
          />

          <textarea
            placeholder="Your Message"
            value={form.message}
            onChange={(e) =>
              setForm({
                ...form,
                message: e.target.value,
              })
            }
          />

          <button className="primary-button">
            Send Message →
          </button>
        </form>
      </div>

      <div className="map">
        📍 FreshBite Location Map
      </div>
    </section>
  );
}