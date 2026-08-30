import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    localStorage.setItem(
      "freshbite-user",
      JSON.stringify({
        name: email.split("@")[0],
        email,
      })
    );

    alert("Login successful!");

    navigate("/account");
  };

  return (
    <section className="auth-page">
      <div className="auth-box">
        <div className="auth-logo">🍴</div>

        <h1>Welcome Back!</h1>

        <p>Login to continue ordering delicious food.</p>

        <form onSubmit={login}>
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <button className="primary-button full">
            Login
          </button>
        </form>

        <p>
          Don't have an account?{" "}
          <Link to="/register">Register</Link>
        </p>
      </div>
    </section>
  );
}