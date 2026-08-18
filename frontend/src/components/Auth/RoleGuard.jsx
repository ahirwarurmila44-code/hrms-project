import {
    Navigate,
} from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";

const RoleGuard = ({
    roles,
    children,
}) => {
    const {
        user,
        hasRole,
    } = useAuth();

    if (!user) {
        return (
            <Navigate
                to="/login"
                replace
            />
        );
    }

    if (!hasRole(roles)) {
        return (
            <Navigate
                to="/unauthorized"
                replace
            />
        );
    }

    return children;
};

export default RoleGuard;