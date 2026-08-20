import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import RegisterForm from "../../components/Auth/RegisterForm";

export default function Register() {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                Loading...
            </div>
        );
    }

    if (user) {
        return <Navigate to="/dashboard" replace />;
    }

    return (
        <div className="min-h-screen bg-[#F8F5EE] flex items-center justify-center p-6">

                {/* Register Card */}

                <div className="absolute left-1/2 top-1/2 z-20 w-[400px] max-w-xl -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-white p-10 shadow-xl">

                    <RegisterForm />

                </div>
        </div>
    );
}