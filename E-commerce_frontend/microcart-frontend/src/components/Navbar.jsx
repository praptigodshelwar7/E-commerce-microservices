import { NavLink, Link ,useNavigate} from "react-router-dom";
import { ShoppingBag, LayoutDashboard, PlusCircle,ClipboardList,Boxes } from "lucide-react";

export default function Navbar() {
    const navigate = useNavigate();

    const handleLogout = () => {
      localStorage.removeItem("token");
      navigate("/login");
    };
  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <div className="brandIcon">M</div>
        <div>
          <h2>GenzyFy</h2>
          <span>Admin Studio</span>
        </div>
      </Link>

      <div className="navlinks">
        <NavLink to="/">
          <LayoutDashboard size={17} /> Dashboard
        </NavLink>
        <NavLink to="/products">
          <ShoppingBag size={17} /> Products
        </NavLink>
        <NavLink to="/add-product" className="addNav">
          <PlusCircle size={17} /> Add Product
        </NavLink>
        <NavLink to="/admin-inventory">
          <Boxes size={17} /> Inventory
        </NavLink>
        <NavLink to="/orders">
          <ClipboardList size={17} /> Orders
        </NavLink>
        <button className="logoutBtn" onClick={handleLogout}>
          Logout
        </button>

      </div>
    </nav>
  );
}