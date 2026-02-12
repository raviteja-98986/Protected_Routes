import { Navigate } from "react-router-dom";

export default function ProtectedRoutes({ children }) {

    const access_token = localStorage.getItem("access_token");
    debugger;
    if (!access_token) {
        return <Navigate to="/" replace />;
    }

    return children;
}
