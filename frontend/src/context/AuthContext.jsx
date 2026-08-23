import { createContext, useContext, useEffect, useState } from "react";
import authService from "../services/authService";
import { storage } from "../utils/storage";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  /*
  |--------------------------------------------------------------------------
  | Clear Authentication
  |--------------------------------------------------------------------------
  */

  const clearAuth = () => {
    storage.clear();
    setUser(null);
  };

  /*
  |--------------------------------------------------------------------------
  | Check Authentication
  |--------------------------------------------------------------------------
  */

  const checkAuth = async () => {
    const token = storage.getToken();

    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const response = await authService.me();

      const authenticatedUser = response?.user;

      if (!authenticatedUser) {
        throw new Error("Authenticated user not returned.");
      }

      setUser(authenticatedUser);
      storage.setUser(authenticatedUser);
    } catch (error) {
      console.error("Authentication failed:", error);

      clearAuth();
    } finally {
      setLoading(false);
    }
  };

  /*
  |--------------------------------------------------------------------------
  | Login
  |--------------------------------------------------------------------------
  */

  const login = async (email, password) => {
    try {
      const response = await authService.login({
        email,
        password,
      });

      const token = response?.token;
      const loggedInUser = response?.user;

      if (!token) {
        throw new Error("Authentication token was not returned.");
      }

      // Store token
      storage.setToken(token);

      // If API returns user, use it directly
      if (loggedInUser) {
        setUser(loggedInUser);
        storage.setUser(loggedInUser);
      } else {
        // Otherwise fetch authenticated user
        await checkAuth();
      }

      return response;
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    }
  };

  /*
  |--------------------------------------------------------------------------
  | Register
  |--------------------------------------------------------------------------
  */

  const register = async (details) => {
    try {
      const response = await authService.register(details);

      return response;
    } catch (error) {
      console.error("Registration failed:", error);
      throw error;
    }
  };

  /*
  |--------------------------------------------------------------------------
  | Logout
  |--------------------------------------------------------------------------
  */

  const logout = async () => {
    try {
      const token = storage.getToken();

      // Only call API when token exists
      if (token) {
        await authService.logout();
      }
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      clearAuth();
    }
  };

  /*
  |--------------------------------------------------------------------------
  | Role Helpers
  |--------------------------------------------------------------------------
  */

  const hasRole = (roles) => {
    if (!user?.role?.slug) {
      return false;
    }

    const roleList = Array.isArray(roles) ? roles : [roles];

    return roleList.includes(user.role.slug);
  };

  /*
  |--------------------------------------------------------------------------
  | Permission Helpers
  |--------------------------------------------------------------------------
  */

  const getPermissions = () => {
    return (user?.role?.permissions || user?.permissions || []).map(
      (permission) =>
        typeof permission === "string" ? permission : permission?.slug,
    );
  };

  const hasPermission = (permission) => {
    if (!user) {
      return false;
    }

    // Super admin has all permissions
    if (user.role?.slug === "super_admin") {
      return true;
    }

    return getPermissions().includes(permission);
  };

  const hasAnyPermission = (permissions) => {
    if (!Array.isArray(permissions)) {
      return false;
    }

    return permissions.some((permission) => hasPermission(permission));
  };

  const hasAllPermissions = (permissions) => {
    if (!Array.isArray(permissions)) {
      return false;
    }

    return permissions.every((permission) => hasPermission(permission));
  };

  /*
  |--------------------------------------------------------------------------
  | Initial Authentication Check
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    checkAuth();
  }, []);

  /*
  |--------------------------------------------------------------------------
  | Context Value
  |--------------------------------------------------------------------------
  */

  const value = {
    user,
    loading,

    isAuthenticated: Boolean(user),

    login,
    register,
    logout,

    checkAuth,
    clearAuth,

    hasRole,

    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/*
|--------------------------------------------------------------------------
| useAuth Hook
|--------------------------------------------------------------------------
*/

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }

  return context;
};
