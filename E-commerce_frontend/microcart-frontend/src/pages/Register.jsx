import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ShoppingBag, Lock, Mail, User } from "lucide-react";
import { register } from "../api/authApi";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await register(form);
      alert("Account created successfully");
      navigate("/login");
    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <section className="authPage">
      <div className="authCard">
        <div className="authVisual">
          <div className="authBag">
            <ShoppingBag size={70} />
          </div>
          <h1>Join Genzyfy</h1>
          <p>Create your admin account to manage your store beautifully.</p>
        </div>

        <form className="authForm" onSubmit={handleRegister}>
          <p className="eyebrow">Admin Signup</p>
          <h2>Create account</h2>

          <div className="authInput">
            <User size={18} />
            <input
              name="name"
              type="text"
              placeholder="Full name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="authInput">
            <Mail size={18} />
            <input
              name="email"
              type="email"
              placeholder="Email address"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="authInput">
            <Lock size={18} />
            <input
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <button className="authBtn" type="submit">
            Sign up
          </button>

          <p className="authSwitch">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </section>
  );
}