import { Navigate } from "react-router-dom";
import { ReactElement } from "react";

interface PrivateRouteProps {
  element: ReactElement;
  isAuthenticated: boolean;
};

const PrivateRoute = ({ element, isAuthenticated }: PrivateRouteProps) => {
  return isAuthenticated ? element : <Navigate to="/" replace />;
};

export default PrivateRoute;