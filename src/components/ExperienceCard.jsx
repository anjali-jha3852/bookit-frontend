import { Link } from "react-router-dom";

export default function ExperienceCard({ exp }) {
  return (
    <div className="p-4 bg-white rounded-xl shadow hover:shadow-md transition">
      <h3 className="font-bold text-lg">{exp.title}</h3>
      <p className="text-sm text-gray-600 mb-3">{exp.description}</p>

      <Link
        to={`/experience/${exp._id}`}
        className="px-3 py-2 bg-blue-600 text-white text-sm rounded"
      >
        View Details
      </Link>
    </div>
  );
}
