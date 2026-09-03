import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import authService from "../services/authService";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = async () => {
    const token = localStorage.getItem("hrms_token");

    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const response = await authService.dashboard();

      const currentUser =
        response?.data?.user ||
        response?.data?.data?.user ||
        response?.user ||
        response?.data;

      setUser(currentUser);

      localStorage.setItem("hrms_user", JSON.stringify(currentUser));
    } catch (error) {
      // console.error("Authentication check failed:", error)
      localStorage.removeItem("hrms_token");
      localStorage.removeItem("hrms_user");

      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const login = async (credentials) => {
    const response = await authService.login(credentials);

    const data = response?.data?.data || response?.data || response;

    const token = data?.token;
    const loggedInUser = data?.user;

    if (!token || !loggedInUser) {
      throw new Error("Invalid login response");
    }

    localStorage.setItem("hrms_token", token);
    localStorage.setItem("hrms_user", JSON.stringify(loggedInUser));

    setUser(loggedInUser);

    return loggedInUser;
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      // console.error("Logout failed:", error);
      alert("Logout failed:", error);
    } finally {
      localStorage.removeItem("hrms_token");
      localStorage.removeItem("hrms_user");

      setUser(null);

      navigate("/login");
    }
  };

  const hasRole = (roles) => {
    if (!user?.role) {
      return false;
    }

    const currentRole = user.role.slug;

    if (Array.isArray(roles)) {
      return roles.includes(currentRole);
    }

    return currentRole === roles;
  };

  const hasPermission = (permission) => {
    if (!user) {
      return false;
    }

    if (user.role?.slug === "super_admin") {
      return true;
    }

    const permissions = user.permissions || user.role?.permissions || [];

    return permissions.some((item) => {
      if (typeof item === "string") {
        return item === permission;
      }

      return item?.slug === permission;
    });
  };
  const hasAnyPermission = (permissions) => {
    return permissions.some((permission) => hasPermission(permission));
  };

  const hasAllPermissions = (permissions) => {
    return permissions.every((permission) => hasPermission(permission));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        hasRole,
        hasPermission,
        hasAnyPermission,
        hasAllPermissions,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
