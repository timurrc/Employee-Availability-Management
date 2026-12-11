import { Navigate, Outlet, useLocation } from "react-router-dom";
import { ROUTES } from "@/constants/routes";
import { selectIsAuth, useAuthStore } from "@/store/auth.store";
import type { Role } from "@/types/employee.types";

interface ProtectedRouteProps {
  mode?: "private" | "guest";
  roles?: Role[];
}

const ProtectedRoute = ({ mode = "private", roles }: ProtectedRouteProps) => {
  const isAuth = useAuthStore(selectIsAuth);
  const role = useAuthStore((state) => state.user?.role);
  const location = useLocation();

  if (mode === "private" && !isAuth) {
    return (
      <Navigate
        to={ROUTES.LOGIN}
        replace
        state={{ from: `${location.pathname}${location.search}` }}
      />
    );
  }

  if (mode === "guest" && isAuth) {
    const from = (location.state as { from?: string } | null)?.from;
    return <Navigate to={from ?? ROUTES.HOME} replace />;
  }

  if (roles && (!role || !roles.includes(role))) {
    return <Navigate to={ROUTES.HOME} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
