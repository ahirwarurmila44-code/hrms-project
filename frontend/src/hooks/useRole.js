import { useAuth } from "./useAuth";

export const useRole = () => {

    const {
        user,
        hasRole,
    } = useAuth();

    return {
        role: user?.role?.slug || null,
        hasRole,
    };
};