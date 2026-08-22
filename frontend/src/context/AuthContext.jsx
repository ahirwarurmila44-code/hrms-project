
import { createContext, useEffect, useState } from "react";
import { createContext, useContext, useEffect, useState} from "react";
import { useNavigate } from "react-router-dom";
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

  // const login = async (email, password) => {
  //   const response = await authService.login({
  //     email,
  //     password,
  //   });

  //   if (!response?.token) {
  //     throw new Error("Authentication token not returned.");
  //   }

  //   storage.setToken(response.token);

  //   if (response.user) {
  //     setUser(response.user);

  //     storage.setUser(response.user);
  //   } else {
  //     await checkAuth();
  //   }

  //   return response;
  // };

  const login = async (email, password) => {
    const response = await authService.login({
      email,
      password,
    });

    const token = response?.token;
    const loggedInUser = response?.user;

    if (!token) {
      throw new Error("Authentication token was not returned.");
    }

    localStorage.setItem("hrms_token", token);

    if (loggedInUser) {
      localStorage.setItem("hrms_user", JSON.stringify(loggedInUser));

      setUser(loggedInUser);
    } else {
      await checkAuth();
    }

    return response;
  };
  /*
    |--------------------------------------------------------------------------
    | Logout
    |--------------------------------------------------------------------------
    */

  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      clearAuth();
    }
  };

  /*
    |--------------------------------------------------------------------------
    | Roles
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
    | Permissions
    |--------------------------------------------------------------------------
    */

  const getPermissions = () => {
    return (user?.role?.permissions || user?.permissions || []).map(
      (permission) =>
        typeof permission === "string" ? permission : permission.slug,
    );
  };

  const hasPermission = (permission) => {
    if (!user) {
      return false;
    }

    if (user.role?.slug === "super_admin") {
      return true;
    }

    return getPermissions().includes(permission);
  };

  const hasAnyPermission = (permissions) => {
    return permissions.some(hasPermission);
  };

  const hasAllPermissions = (permissions) => {
    return permissions.every(hasPermission);
  };

  /*
    |--------------------------------------------------------------------------
    | Initial Check
    |--------------------------------------------------------------------------
    */

  useEffect(() => {
    checkAuth();
  }, []);

  const value = {
    user,

    loading,

    isAuthenticated: Boolean(user),

    login,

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
    //         setUser(null);
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    const login = async (credentials) => {
        await authService.login(credentials);

        const currentUser =
            await authService.dashboard();

        setUser(currentUser);

        navigate("/dashboard");
    };

    const register = async (details) => {
        await authService.register(details);

        navigate("/login");
    };

    const logout = async () => {
        try {
            await authService.logout();
        } catch (error) {
            console.error("Logout Error:", error);
        } finally {
            setUser(null);
            navigate("/login", { replace: true });
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                register,
                logout,
                checkAuth,
                isAuthenticated: !!user,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
// };

export const useAuth = () =>
    useContext(AuthContext);

