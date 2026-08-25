export const canAccessMenuItem = (item, hasPermission) => {
  if (item.permission) {
    return hasPermission(item.permission);
  }

  if (item.permissions?.length) {
    return item.permissions.some((permission) =>
      hasPermission(permission)
    );
  }

  return true;
};