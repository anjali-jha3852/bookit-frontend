import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchExperienceById } from "../api";


export default function Details() {
  const { id } = useParams();
  const nav = useNavigate();
  const [exp, setExp] = useState(null);

  useEffect(() => {
    fetchExperienceById(id).then((res) => setExp(res.data));
  }, []);

  if (!exp) return <p className="p-4">Loading...</p>;

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold">{exp.title}</h2>
      <p className="mt-2">{exp.description}</p>

      <button
        className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
        onClick={() => nav("/checkout", { state: exp })}
      >
        Book Now
      </button>
    </div>
  );
}
