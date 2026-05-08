import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../provider/AuthProvider";
import useAdmin from "../hooks/useAdmin";

const AdminRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const [isAdmin, adminLoading] = useAdmin();

  if (loading || adminLoading) {
    return (
      <div className="min-h-screen flex justify-center items-center text-white text-3xl">
        Loading Dashboard...
      </div>
    );
  }

  if (user && isAdmin) {
    return children;
  }

  return <Navigate to="/" />;
};

export default AdminRoute;
