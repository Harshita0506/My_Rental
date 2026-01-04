import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { API_URL } from "../../config";

const AuthenticatedUser = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch(`${API_URL}/users/me`, {
          method: "GET",
          credentials: "include",
        });

        if (!response.ok) {
          throw new Error("Not authenticated");
        }
      } catch (error) {
        // token invalid / expired / missing
        localStorage.removeItem("user");
        localStorage.removeItem("favouriteRooms");
        navigate("/login");
      }
    };

    checkAuth();
  }, [navigate]);

  return <Outlet />;
};

export default AuthenticatedUser;
