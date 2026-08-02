import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

const LogoutButton = () => {
    const { logout } = useAuth();
    const [loading, setLoading] = useState(false);

    const handleLogout = async () => {
        try {
            setLoading(true);
            await logout();
        } finally {
            setLoading(false);
        }
    };

    return (
        <button
            className="btn btn-danger"
            onClick={handleLogout}
            disabled={loading}
        >
            {loading ? "Logging out..." : "Logout"}
        </button>
    );
};

export default LogoutButton;