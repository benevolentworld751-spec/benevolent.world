import { useEffect, useState } from "react";
import { Outlet, Navigate } from "react-router-dom";
import Spinner from "../components/Spinner";

const API_URL =
  import.meta.env.MODE === "development"
    ? "http://localhost:5000"
    : import.meta.env.VITE_SERVER_URL;

const PrivateRoute = () => {
  const [ok, setOk] = useState(null);

  useEffect(() => {
    let mounted = true;

    const authCheck = async () => {
      try {
        const res = await fetch(`${API_URL}/api/user/user-auth`, {
          credentials: "include",
        });

        if (!mounted) return;
        setOk(res.ok);
      } catch (err) {
        console.error("User auth error:", err);
        if (mounted) setOk(false);
      }
    };

    authCheck();

    return () => {
      mounted = false;
    };
  }, []);

  if (ok === null) return <Spinner />;

  return ok ? <Outlet /> : <Navigate to="/login" replace />;
};

export default PrivateRoute;
