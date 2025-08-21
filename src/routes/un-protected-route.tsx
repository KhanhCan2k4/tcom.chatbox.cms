import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/auth/use-auth";

const UnProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  if (!user) {
    return children;
  }
  return <Navigate to="/home" />;
};

export default UnProtectedRoute;
