import { createContext, useContext, useEffect, useState } from "react";

import authService from "../services/authService";

export const AuthContext = createContext(null);

/**
 * ============================================================
 * useAuth
 * ============================================================
 */
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};

/**
 * ============================================================
 * AuthProvider
 * ============================================================
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  /**
   * ========================================================
   * CLEAR AUTHENTICATION
   * ========================================================
   */
  const clearAuth = () => {
    localStorage.removeItem("hrms_token");
    localStorage.removeItem("hrms_user");

    setUser(null);
  };

  /**
   * ========================================================
   * CHECK AUTHENTICATION
   * ========================================================
   *
   * Runs:
   * - When application starts
   * - When browser refreshes
   * - When token exists
   */
  const checkAuth = async () => {
    const token = localStorage.getItem("hrms_token");

    /**
     * No token
     */
    if (!token) {
      setUser(null);
      setLoading(false);

      return;
    }

    try {
      /**
       * Ask Laravel:
       *
       * Who is this authenticated user?
       */
      const response = await authService.me();

      const authenticatedUser = response?.user;

      if (!authenticatedUser) {
        throw new Error("Authenticated user was not returned.");
      }

      /**
       * Store authenticated user
       */
      setUser(authenticatedUser);

      localStorage.setItem("hrms_user", JSON.stringify(authenticatedUser));
    } catch (error) {
      console.error("Authentication check failed:", error);

      clearAuth();
    } finally {
      setLoading(false);
    }
  };

  /**
   * ========================================================
   * LOGIN
   * ========================================================
   */
  const login = async (email, password) => {
    /**
     * IMPORTANT:
     *
     * authService.login() expects
     * an object.
     */
    const response = await authService.login({
      email,
      password,
    });

    const token = response?.token;

    const loggedInUser = response?.user;

    /**
     * Token must exist
     */
    if (!token) {
      throw new Error("Authentication token was not returned.");
    }

    /**
     * Save token
     */
    localStorage.setItem("hrms_token", token);

    /**
     * If login API returned user
     */
    if (loggedInUser) {
      setUser(loggedInUser);

      localStorage.setItem("hrms_user", JSON.stringify(loggedInUser));
    } else {
      /**
       * Otherwise fetch current user
       */
      await checkAuth();
    }

    return response;
  };

  /**
   * ========================================================
   * REGISTER
   * ========================================================
   */
  const register = async (details) => {
    return await authService.register(details);
  };

  /**
   * ========================================================
   * LOGOUT
   * ========================================================
   */
  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error("Logout Error:", error);
    } finally {
      clearAuth();
    }
  };

  /**
   * ========================================================
   * HAS ROLE
   * ========================================================
   */
  const hasRole = (roles) => {
    if (!user?.role?.slug) {
      return false;
    }

    const roleList = typeof roles === "string" ? [roles] : roles;

    if (!Array.isArray(roleList)) {
      return false;
    }

    return roleList.includes(user.role.slug);
  };

  /**
   * ========================================================
   * GET PERMISSION SLUGS
   * ========================================================
   */
  const getPermissionSlugs = () => {
    if (!user) {
      return [];
    }

    /**
     * user.permissions
     */
    if (Array.isArray(user.permissions)) {
      return user.permissions
        .map((permission) =>
          typeof permission === "string" ? permission : permission?.slug,
        )
        .filter(Boolean);
    }

    /**
     * user.role.permissions
     */
    if (Array.isArray(user?.role?.permissions)) {
      return user.role.permissions
        .map((permission) =>
          typeof permission === "string" ? permission : permission?.slug,
        )
        .filter(Boolean);
    }

    return [];
  };

  /**
   * ========================================================
   * HAS PERMISSION
   * ========================================================
   */
  const hasPermission = (permission) => {
    if (!user) {
      return false;
    }

    /**
     * Super Admin bypass
     */
    if (user?.role?.slug === "super_admin") {
      return true;
    }

    return getPermissionSlugs().includes(permission);
  };

  /**
   * ========================================================
   * HAS ANY PERMISSION
   * ========================================================
   */
  const hasAnyPermission = (permissions) => {
    if (!Array.isArray(permissions)) {
      return false;
    }

    return permissions.some((permission) => hasPermission(permission));
  };

  /**
   * ========================================================
   * HAS ALL PERMISSIONS
   * ========================================================
   */
  const hasAllPermissions = (permissions) => {
    if (!Array.isArray(permissions)) {
      return false;
    }

    return permissions.every((permission) => hasPermission(permission));
  };

  /**
   * ========================================================
   * INITIAL AUTH CHECK
   * ========================================================
   */
  useEffect(() => {
    checkAuth();
  }, []);

  /**
   * ========================================================
   * CONTEXT VALUE
   * ========================================================
   */
  const value = {
    user,

    loading,

    isAuthenticated: Boolean(user),

    login,

    logout,

    register,

    checkAuth,

    clearAuth,

    hasRole,

    hasPermission,

    hasAnyPermission,

    hasAllPermissions,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
