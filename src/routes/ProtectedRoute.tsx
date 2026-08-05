// protectedRoute.tsx
import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../auth/store/authStore";

export default function ProtectedRoute() {
  const token = useAuthStore((state) => state.accessToken);

  return token ? <Outlet /> : <Navigate to="/login" replace />;
}
