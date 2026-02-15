
 import { useAuth } from "../hooks/useAuth";
 import { Navigate,Outlet } from "react-router-dom";
 import DashboardPage from "../pages/DashboardPage";
 import UserCard from "./UserCard";
 import LogsPage from "../pages/LogsPage";
  function ProtectedRoute () {
    const {user} = useAuth ();
     if (!user) {
        return <Navigate to={'/login'} replace />
     }
     

    return <Outlet />
  }
  export default ProtectedRoute