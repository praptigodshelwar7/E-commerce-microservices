import { Navigate } from "react-router-dom";

const ProtectedCustomerRoute = ({ children }) => {

    const role = localStorage.getItem("role");

    return role === "CUSTOMER"
        ? children
        : <Navigate to="/admin" />;
};

export default ProtectedCustomerRoute;