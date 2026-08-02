import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import LoginForm from "../../components/Auth/LoginForm";

export default function Login() {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center">
                Loading...
            </div>
        );
    }

    if (user) {
        return <Navigate to="/dashboard" replace />;
    }

    return (
         <div className="min-h-screen bg-[#f7f3eb] flex items-center justify-center p-8">
             {/* /* Login Card */ }

                <div className="absolute left-1/2 top-1/2 z-20 w-[370px] -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-white p-10 shadow-2xl">

                    <LoginForm />

                </div>
        </div>
    );
}