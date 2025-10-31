import { useEffect, useState } from "react";
import { fetchExperiences } from "../api";
import ExperienceCard from "../components/ExperienceCard";


export default function Home() {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchExperiences()
      .then((res) => {
        setExperiences(res.data.experiences || []); // ✅ Fix
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="p-4">Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Experiences</h1>

      {experiences.length === 0 ? (
        <p>No experiences available</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {experiences.map((exp) => (
            <ExperienceCard key={exp._id} exp={exp} />
          ))}
        </div>
      )}
    </div>
  );
}

