import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthStore } from "../../store/Store";

const ProtectedRoute = () => {
  const location = useLocation();
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  return isLoggedIn ? (
    <Outlet />
  ) : (
    <Navigate to="/login" replace state={{ from: location }} />
  );
};

export default ProtectedRoute;
