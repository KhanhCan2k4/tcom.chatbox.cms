import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/auth/useAuth";

const UnProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  if (!user) {
    return children;
  }
  return <Navigate to="/dashboard" />;
};

export default UnProtectedRoute;
