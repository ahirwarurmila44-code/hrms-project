export const getDashboardPath = (user) => {
    if (!user?.roles?.length) {
        return "/login";
    }

    const roles = user.roles;

    if (roles.includes("super-admin")) {
        return "/admin/dashboard";
    }

    if (roles.includes("admin")) {
        return "/admin/dashboard";
    }

    if (roles.includes("hr")) {
        return "/hr/dashboard";
    }

    if (roles.includes("manager")) {
        return "/manager/dashboard";
    }

    if (roles.includes("employee")) {
        return "/employee/dashboard";
    }

    return "/unauthorized";
};