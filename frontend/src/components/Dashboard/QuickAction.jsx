import { Link } from "react-router-dom";

const QuickAction = ({ title, description, icon, to }) => {
  const content = (
    <div className="rounded-2xl bg-white p-2 shadow-sm transition hover:-translate-y-1 hover:shadow-md py-12">
      <div className="flex items-center gap-4">
        <div className="text-3xl">{icon}</div>

        <div>
          <h3 className="font-semibold text-gray-800">{title}</h3>

          <p className="mt-1 text-sm text-gray-500">{description}</p>
        </div>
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

export default QuickAction;
