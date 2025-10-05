import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AppLayout from "./AppLayout";
import Navbar from "./Navbar";

const ProtectedRoute = () => {
  const { token, logout } = useAuth();

  // Check if the user is authenticated via our AuthContext
  if (!token) {
    // If not, redirect them to the /login page
    return <Navigate to="/login" />;
  }

  // If they are authenticated, render the child route's content
  // The <Outlet /> is a placeholder for the actual page (e.g., DashboardPage)
  return (
    <AppLayout>
      <Navbar onLogout={logout} />
      <Outlet />
    </AppLayout>
  );
};

export default ProtectedRoute;