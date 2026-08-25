import { Link } from "react-router-dom";

const StatCard = ({ title, value, description, icon, to }) => {
  const content = (
    <div className="rounded-2xl bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>

          <h3 className="mt-2 text-2xl font-bold text-gray-800">{value}</h3>

          <p className="mt-1 text-xs text-gray-400">{description}</p>
        </div>

        <div className="text-3xl">{icon}</div>
      </div>
    </div>
  );

  if (to) {
    return (
      <Link to={to} className="block">
        {content}
      </Link>
    );
  }

  return content;
};

export default StatCard;
