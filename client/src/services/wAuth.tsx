import { useEffect, useState, type JSX } from "react";
import { Navigate, useLocation } from "react-router-dom";
import api from "./api";
import { getToken, logout } from "./auth";

interface PrivateRouteProps {
  children: JSX.Element;
}

export default function PrivateRoute({ children }: PrivateRouteProps) {
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const location = useLocation();

  useEffect(() => {
    async function verify() {
      try {
        const token = getToken();
        if (!token) throw new Error("No token");

        const res = await api.get("/api/user/checktoken", {
          params: { token },
        });

        if (res.data.status === 200) {
          setIsAuthenticated(true);
        } else {
          logout();
          setIsAuthenticated(false);
        }
      } catch {
        logout();
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    }

    verify();
  }, []);

  if (loading) return <div>Carregando...</div>;

  if (!isAuthenticated)
    return <Navigate to="/" replace state={{ from: location }} />;

  return children;
}