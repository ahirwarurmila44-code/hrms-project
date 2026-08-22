import { Navigate,} from "react-router-dom";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import LoginForm from "../../components/Auth/LoginForm";
import {useAuth,} from "../../hooks/useAuth";
import LoginForm from "../../components/Auth/LoginForm";

const Login = () => {

    const {
        user,
        loading,
    } = useAuth();

    if (loading) {

        return (
            <div className="flex min-h-screen items-center justify-center">
                Loading...
            </div>
        );
    }

    if (user) {

        return (
            <Navigate
                to="/dashboard"
                replace
            />
        );
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100">

            <div className="w-full max-w-md rounded-xl bg-white p-8 shadow">

                <LoginForm />

            </div>

        </div>
    );
};

export default Login;

