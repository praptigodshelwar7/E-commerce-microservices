import { Navigate } from "react-router-dom";

const ProtectedAdminRoute = ({ children }) => {

    const role = localStorage.getItem("role");

    return role === "ADMIN"
        ? children
        : <Navigate to="/customer" />;
};

export default ProtectedAdminRoute;