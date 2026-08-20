<<<<<<< HEAD
import {
    BrowserRouter,
    Navigate,
    Route,
    Routes,
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import Login from "./pages/Auth/Login";
import Dashboard from "./pages/Dashboard/Dashboard";

import ProtectedRoute
    from "./components/Auth/ProtectedRoute";

const Unauthorized = () => {
    return (
        <div className="flex min-h-screen items-center justify-center">
            <div className="text-center">
                <h1 className="text-3xl font-bold">
                    403
                </h1>

                <p className="text-gray-500">
                    You are not authorized to access
                    this page.
                </p>
            </div>
        </div>
    );
};

const App = () => {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    <Route
                        path="/login"
                        element={<Login />}
                    />

                    <Route
                        path="/unauthorized"
                        element={<Unauthorized />}
                    />

                    <Route
                        element={
                            <ProtectedRoute />
                        }
                    >
                        <Route
                            path="/dashboard"
                            element={
                                <Dashboard />
                            }
                        />
                    </Route>

                    <Route
                        path="*"
                        element={
                            <Navigate
                                to="/dashboard"
                                replace
                            />
                        }
                    />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
};

export default App;

// import {
//     BrowserRouter,
//     Navigate,
//     Route,
//     Routes,
// } from "react-router-dom";

// import { AuthProvider } from "./context/AuthContext";

// import Login from "./pages/Auth/Login";
// import Dashboard from "./pages/Dashboard";

// import ProtectedRoute
//     from "./components/Auth/ProtectedRoute";

// const Unauthorized = () => {
//     return (
//         <div className="flex min-h-screen items-center justify-center">
//             <div className="text-center">
//                 <h1 className="text-3xl font-bold">
//                     403
//                 </h1>

//                 <p className="text-gray-500">
//                     You are not authorized to access
//                     this page.
//                 </p>
//             </div>
//         </div>
//     );
// };

// const App = () => {
//     return (
//         <BrowserRouter>
//             <AuthProvider>
//                 <Routes>
//                     <Route
//                         path="/login"
//                         element={<Login />}
//                     />

//                     <Route
//                         path="/unauthorized"
//                         element={<Unauthorized />}
//                     />

//                     <Route
//                         element={
//                             <ProtectedRoute />
//                         }
//                     >
//                         <Route
//                             path="/dashboard"
//                             element={
//                                 <Dashboard />
//                             }
//                         />
//                     </Route>

//                     <Route
//                         path="*"
//                         element={
//                             <Navigate
//                                 to="/dashboard"
//                                 replace
//                             />
//                         }
//                     />
//                 </Routes>
//             </AuthProvider>
//         </BrowserRouter>
//     );
// };

// export default App;
=======
import { AuthProvider } from "./context/AuthContext";
import AppRoutes from "./routes/AppRoutes";

function App() {
    return (
        <AuthProvider>
            <AppRoutes />
        </AuthProvider>
    );
}

export default App;
>>>>>>> main
