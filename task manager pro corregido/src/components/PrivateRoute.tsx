import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext"

export const PrivateRoute = () => {
    const { state } = useAuth();

    if (!state.user) {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
}