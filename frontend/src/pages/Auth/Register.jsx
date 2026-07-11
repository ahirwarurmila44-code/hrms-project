import { Navigate } from "react-router-dom";
import RegisterForm from "../../components/Auth/RegisterForm";
import { useAuth } from "../../context/AuthContext";

const Register = () => {

    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center vh-100">
                Loading...
            </div>
        );
    }

    if (user) {
        return <Navigate to="/dashboard" replace />;
    }

    return (
        <div className="container-fluid min-vh-100 d-flex justify-content-center align-items-center bg-light">
            <div className="row w-100 justify-content-center">
                <div className="col-md-6 col-lg-5">
                    <div className="card shadow">
                        <div className="card-body">

                            <h3 className="text-center mb-4">
                                Register
                            </h3>

                            <RegisterForm />

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

};

export default Register;