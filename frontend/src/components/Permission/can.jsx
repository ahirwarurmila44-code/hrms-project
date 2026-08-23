import { usePermission } from "../../hooks/usePermission";

const Can = ({ permission, children, fallback = null }) => {
  const { hasPermission } = usePermission();

  if (!hasPermission(permission)) {
    return fallback;
  }

  return children;
};

export default Can;

// Use: 

// <Can permission="employees.create">
//   <button>Add Employee</button>
// </Can>;