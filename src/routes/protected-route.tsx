import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/auth/use-auth";
import URLS from "../constants/urls";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  if (user) {
    return children;
  }
  return <Navigate to={URLS.LOGIN} />;
};

export default ProtectedRoute;
