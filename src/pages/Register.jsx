import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const change = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const register = (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.email ||
      !form.password
    ) {
      alert("Please fill all fields.");
      return;
    }

    localStorage.setItem(
      "freshbite-user",
      JSON.stringify(form)
    );

    alert("Registration successful!");

    navigate("/account");
  };

  return (
    <section className="auth-page">
      <div className="auth-box">
        <div className="auth-logo">🍴</div>

        <h1>Create Account</h1>

        <p>Join FreshBite today.</p>

        <form onSubmit={register}>
          <input
            name="name"
            placeholder="Full name"
            value={form.name}
            onChange={change}
          />

          <input
            name="email"
            type="email"
            placeholder="Email address"
            value={form.email}
            onChange={change}
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={change}
          />

          <button className="primary-button full">
            Create Account
          </button>
        </form>

        <p>
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </p>
      </div>
    </section>
  );
}