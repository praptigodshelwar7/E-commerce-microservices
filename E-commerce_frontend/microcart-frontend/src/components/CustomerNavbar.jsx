import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, Home, Store, Shield } from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

export default function CustomerNavbar() {
    const navigate = useNavigate();

    const cartItems = useSelector(
      state => state.cart.items
    );

    const totalItems = cartItems.reduce(
      (sum, item) => sum + item.quantity,
      0
    );
  return (
    <header className="customerNavbar">
      <Link to="/customer" className="customerBrand">
        <div className="brandLogo">G</div>
        <div>
          <h2>Genzyfy</h2>
          <p>Fashion Store</p>
        </div>
      </Link>

      <nav className="customerLinks">
        <NavLink to="/customer">
          <Home size={18} /> Home
        </NavLink>

        <NavLink to="/customer/products">
          <Store size={18} /> Shop
        </NavLink>



        <button
          className="cartBtn"
          onClick={() => navigate("/customer/cart")}
        >
          Cart ({totalItems})
        </button>
        <NavLink to="/login" className="adminLink">
        <Shield size={18} /> Logout
                </NavLink>
      </nav>
    </header>
  );
}