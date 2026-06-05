import api from "@/lib/api";
import React, { useEffect, useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Outlet } from "react-router-dom";
import LoadingIcon from "../../ui/LoadingIcon";
import LoadingScreen from "@/components/ui/LoadingScreen";

const ProtectedRoute = ({ allowedRole }) => {
  const [isAuthorized, setIsAuthorized] = useState(null);
  const navigate = useNavigate();

  const fetchUserData = useCallback(async () => {
    try {
      const response = await api.get("/auth/me", { withCredentials: true });

      if (response.status === 200) {
        const userRole = response.data.message.role;

        // Allow exact role match OR allow admin to access HR routes
        const allowed =
          allowedRole === userRole || (allowedRole === "hr" && userRole === "admin");

        if (!allowed) {
          toast.error("Unauthorized access.");
          navigate("/login");
          setIsAuthorized(false);
        } else {
          setIsAuthorized(true);
        }
      }
    } catch {
      toast.error("Session expired. Please log in again.");
      navigate("/login");
    }
  }, [navigate, allowedRole]);

  useEffect(() => {
    fetchUserData();
  }, [fetchUserData]);

  if (isAuthorized === null) {
    return <LoadingScreen />;
  }

  return isAuthorized ? <Outlet /> : null;
};

export default ProtectedRoute;
