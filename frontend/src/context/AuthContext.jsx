// import {
//     createContext,
//     useEffect,
//     useState,
// } from "react";

// import authApi from "../api/authApi";

// export const AuthContext =
//     createContext(null);

// export const AuthProvider = ({
//     children,
// }) => {
//     const [user, setUser] =
//         useState(null);

//     const [loading, setLoading] =
//         useState(true);

//     const login = async (
//         email,
//         password
//     ) => {
//         const data =
//             await authApi.login({
//                 email,
//                 password,
//             });

//         localStorage.setItem(
//             "hrms_token",
//             data.token
//         );

//         localStorage.setItem(
//             "hrms_user",
//             JSON.stringify(data.user)
//         );

//         setUser(data.user);

//         return data;
//     };

//     const logout = async () => {
//         try {
//             await authApi.logout();
//         } catch (error) {
//             console.error(error);
//         } finally {
//             localStorage.removeItem(
//                 "hrms_token"
//             );

//             localStorage.removeItem(
//                 "hrms_user"
//             );

//             setUser(null);
//         }
//     };

//     const loadUser = async () => {
//         const token =
//             localStorage.getItem(
//                 "hrms_token"
//             );

//         if (!token) {
//             setLoading(false);
//             return;
//         }

//         try {
//             const data =
//                 await authApi.me();

//             setUser(data.user);

//             localStorage.setItem(
//                 "hrms_user",
//                 JSON.stringify(data.user)
//             );
//         } catch (error) {
//             localStorage.removeItem(
//                 "hrms_token"
//             );

//             localStorage.removeItem(
//                 "hrms_user"
//             );

//             setUser(null);
//         } finally {
//             setLoading(false);
//         }
//     };

//     useEffect(() => {
//         loadUser();
//     }, []);

//     const hasRole = (roles) => {
//         if (!user?.role) {
//             return false;
//         }

//         if (typeof roles === "string") {
//             roles = [roles];
//         }

//         return roles.includes(
//             user.role.slug
//         );
//     };

//     const hasPermission = (
//         permission
//     ) => {
//         if (
//             user?.role?.slug ===
//             "super_admin"
//         ) {
//             return true;
//         }

//         return (
//             user?.permissions?.includes(
//                 permission
//             ) ?? false
//         );
//     };

//     const hasAnyPermission = (
//         permissions
//     ) => {
//         return permissions.some(
//             (permission) =>
//                 hasPermission(permission)
//         );
//     };

//     return (
//         <AuthContext.Provider
//             value={{
//                 user,
//                 loading,
//                 login,
//                 logout,
//                 hasRole,
//                 hasPermission,
//                 hasAnyPermission,
//             }}
//         >
//             {children}
//         </AuthContext.Provider>
//     );
// };

import {
    createContext,
    useEffect,
    useState,
} from "react";

import authApi from "../api/authApi";

export const AuthContext =
    createContext(null);

export const AuthProvider = ({
    children,
}) => {
    const [user, setUser] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    const login = async (
        email,
        password
    ) => {
        const data =
            await authApi.login({
                email,
                password,
            });

        localStorage.setItem(
            "hrms_token",
            data.token
        );

        localStorage.setItem(
            "hrms_user",
            JSON.stringify(data.user)
        );

        setUser(data.user);

        return data;
    };

    const logout = async () => {
        try {
            await authApi.logout();
        } catch (error) {
            console.error(error);
        } finally {
            localStorage.removeItem(
                "hrms_token"
            );

            localStorage.removeItem(
                "hrms_user"
            );

            setUser(null);
        }
    };

    const loadUser = async () => {
        const token =
            localStorage.getItem(
                "hrms_token"
            );

        if (!token) {
            setLoading(false);
            return;
        }

        try {
            const data =
                await authApi.me();

            setUser(data.user);

            localStorage.setItem(
                "hrms_user",
                JSON.stringify(data.user)
            );
        } catch (error) {
            localStorage.removeItem(
                "hrms_token"
            );

            localStorage.removeItem(
                "hrms_user"
            );

            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadUser();
    }, []);

    const hasRole = (roles) => {
        if (!user?.role) {
            return false;
        }

        if (typeof roles === "string") {
            roles = [roles];
        }

        return roles.includes(
            user.role.slug
        );
    };

    const hasPermission = (
        permission
    ) => {
        if (
            user?.role?.slug ===
            "super_admin"
        ) {
            return true;
        }

        return (
            user?.permissions?.includes(
                permission
            ) ?? false
        );
    };

    const hasAnyPermission = (
        permissions
    ) => {
        return permissions.some(
            (permission) =>
                hasPermission(permission)
        );
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                logout,
                hasRole,
                hasPermission,
                hasAnyPermission,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};