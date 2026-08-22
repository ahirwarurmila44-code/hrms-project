import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import ProtectedRoute from "./routes/guards/ProtectedRoute";

import GuestRoute from "./routes/guards/GuestRoute";

import Login from "./pages/Auth/Login";

import Dashboard from "./pages/Dashboard/Dashboard";

import Profile from "./pages/Profile/Profile";

import Employees from "./pages/Employees/Employees";

import Unauthorized from "./pages/Errors/Unauthorized";

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* ================================= */}
          {/* GUEST ROUTES */}
          {/* ================================= */}

          <Route element={<GuestRoute />}>
            <Route path="/login" element={<Login />} />
          </Route>

          {/* ================================= */}
          {/* PROTECTED ROUTES */}
          {/* ================================= */}

          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />

            <Route path="/profile" element={<Profile />} />

            <Route path="/employees" element={<Employees />} />
          </Route>

          {/* ================================= */}
          {/* ERRORS */}
          {/* ================================= */}

          <Route path="/unauthorized" element={<Unauthorized />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
