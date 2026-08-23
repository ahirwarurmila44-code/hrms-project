import { useAuth } from "./useAuth";

export const usePermission = () => {

    const {
        hasPermission,
        hasAnyPermission,
        hasAllPermissions,
    } = useAuth();

    return {
        hasPermission,
        hasAnyPermission,
        hasAllPermissions,
    };
};