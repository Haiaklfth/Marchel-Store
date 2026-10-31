import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/authContext";

function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <section className="flex min-h-[50vh] items-center justify-center px-6">
        <p className="text-gray-500">Memeriksa sesi login...</p>
      </section>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}

export default ProtectedRoute;
