import { useState } from "react";
import { useNavigate,Link } from "react-router-dom";
import { ShoppingBag, Lock, Mail } from "lucide-react";
import { login } from "../api/authApi";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await login(form);
        
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("name", res.data.name);
      localStorage.setItem("email", res.data.email);
      localStorage.setItem("role", res.data.role);

      if (res.data.role === "ADMIN") {
        navigate("/");
      } else {
        navigate("/customer");
      }

    } catch (err) {
      alert("Invalid email or password");
    }
  };

  return (
    <section className="authPage">
      <div className="authCard">
        <div className="authVisual">
          <div className="authBag">
            <ShoppingBag size={70} />
          </div>
          <h1>Welcome to Genzyfy</h1>
          <p>Login to manage your store dashboard beautifully.</p>
        </div>

        <form className="authForm" onSubmit={handleLogin}>
          <p className="eyebrow">Admin Login</p>
          <h2>Sign in</h2>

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
            Login
          </button>
          <p className="authSwitch">
            Don’t have an account? <Link to="/register">Sign up</Link>
          </p>
        </form>
      </div>
    </section>
  );
}