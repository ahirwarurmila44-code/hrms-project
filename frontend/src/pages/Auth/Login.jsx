import { Navigate } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";

import LoginForm from "../../components/Auth/LoginForm";

const Login = () => {
  const { user, loading } = useAuth();

  /**
   * Don't make redirect decision
   * while authentication is loading.
   */
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading...
      </div>
    );
  }

  /**
   * Already authenticated.
   */
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f3eb] p-8">
      <div className="w-full max-w-[370px] rounded-3xl bg-white p-10 shadow-2xl">
        <LoginForm />
      </div>
    </div>
  );
};

export default Login;
