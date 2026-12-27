import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { FlaskConical } from "lucide-react";
import { experiments } from "../lib/experiments-data";
import ExperimentCard from "../components/ExperimentCard";
import ExperimentFilters from "../components/ExperimentFilters";

export default function Experiments() {
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(searchParams.get("category") || null);
  const [ageGroup, setAgeGroup] = useState(searchParams.get("age") || null);
  const [difficulty, setDifficulty] = useState(null);

  useEffect(() => {
    const cat = searchParams.get("category");
    const age = searchParams.get("age");
    if (cat) setCategory(cat);
    if (age) setAgeGroup(age);
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return experiments.filter((exp) => {
      const matchesSearch =
        !q ||
        exp.title.toLowerCase().includes(q) ||
        exp.description.toLowerCase().includes(q) ||
        exp.materials.some((m) => m.toLowerCase().includes(q));
      const matchesCategory = !category || exp.category === category;
      const matchesAge = !ageGroup || exp.ageGroup === ageGroup;
      const matchesDifficulty = !difficulty || exp.difficulty === difficulty;
      return matchesSearch && matchesCategory && matchesAge && matchesDifficulty;
    });
  }, [search, category, ageGroup, difficulty]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-1">All Experiments</h1>
        <p className="text-slate-500">{experiments.length} experiments to explore</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1">
          <div className="lg:sticky lg:top-24">
            <ExperimentFilters
              search={search}
              setSearch={setSearch}
              category={category}
              setCategory={setCategory}
              ageGroup={ageGroup}
              setAgeGroup={setAgeGroup}
              difficulty={difficulty}
              setDifficulty={setDifficulty}
            />
          </div>
        </aside>

        <div className="lg:col-span-3">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-24 bg-white rounded-2xl border border-slate-200">
              <FlaskConical className="w-12 h-12 text-slate-300 mb-4" />
              <h3 className="text-lg font-semibold text-slate-700 mb-1">No experiments found</h3>
              <p className="text-slate-500">Try adjusting your search or filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered.map((exp, i) => (
                <ExperimentCard key={exp.id} experiment={exp} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
