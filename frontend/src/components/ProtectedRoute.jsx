import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// roles = array of allowed roles for the route
const PrivateRoute = ({ children, roles = [] }) => {
  const { user } = useAuth();

  if (!user) {
    // Not logged in → redirect to login
    return <Navigate to="/login" replace />;
  }

  if (roles.length > 0 && !roles.includes(user.role)) {
    // Logged in but role not allowed → redirect to home
    return <Navigate to="/" replace />;
  }

  return children;
};

export default PrivateRoute;
