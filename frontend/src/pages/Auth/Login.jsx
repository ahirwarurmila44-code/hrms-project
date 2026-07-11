import { Navigate } from "react-router-dom";
import LoginForm from "../../components/Auth/LoginForm";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-vh-100 d-flex justify-content-center align-items-center">
                <h5>Loading...</h5>
            </div>
        );
    }

    if (user) {
        return <Navigate to="/dashboard" replace />;
    }

    return (
        <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light">
            <div className="row w-100 justify-content-center">
                <div className="col-md-5 col-lg-4">
                    <div className="card shadow">
                        <div className="card-body p-4">
                            <h3 className="text-center mb-4">
                                HRMS Login
                            </h3>

                            <LoginForm />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;