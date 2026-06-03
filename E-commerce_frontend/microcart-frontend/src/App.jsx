import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import AddProduct from "./pages/AddProduct";
import Orders from "./pages/Orders";
import AdminInventory from "./pages/AdminInventory";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CustomerHome from "./pages/customer/CustomerHome";
import CustomerProducts from "./pages/customer/CustomerProducts";
import CustomerCart from "./pages/customer/CustomerCart";
import CustomerNavbar from "./components/CustomerNavbar";

function CustomerLayout() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (role !== "CUSTOMER") {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <CustomerNavbar />
      <Outlet />
    </>
  );
}
function AdminLayout() {
   const token = localStorage.getItem("token");
   const role = localStorage.getItem("role");

   console.log("Admin role:", role);

   if (!token) {
     return <Navigate to="/login" replace />;
   }

   if (role !== "ADMIN") {
     return <Navigate to="/customer" replace />;
   }

   return (
     <>
       <Navbar />
       <Outlet />
     </>
   );
 }

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin */}
        <Route element={<AdminLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/admin-inventory" element={<AdminInventory />} />
          <Route path="/orders" element={<Orders />} />
        </Route>

        {/* Customer */}
        <Route element={<CustomerLayout />}>
          <Route path="/customer" element={<CustomerHome />} />
          <Route path="/customer/products" element={<CustomerProducts />} />
          <Route path="/customer/cart" element={<CustomerCart />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}