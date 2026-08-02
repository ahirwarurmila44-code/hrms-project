import { createContext, useContext, useEffect, useState} from "react";

import { useNavigate } from "react-router-dom";

import authService from "../services/authService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    useEffect(() => {
        checkAuth();
    }, []);


    const checkAuth = async () => {
        try {
            const currentUser = await authService.dashboard();
            setUser(currentUser);
        } catch (error) {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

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
};

export const useAuth = () =>
    useContext(AuthContext);