import { Search, X } from "lucide-react";
import { CATEGORIES, AGE_GROUPS, DIFFICULTY_LEVELS } from "../lib/experiments-data";

function ToggleGroup({ label, options, value, onChange, getLabel }) {
  return (
    <div>
      <h4 className="text-sm font-semibold text-slate-700 mb-2">{label}</h4>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const active = value === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChange(active ? null : opt.id)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                active
                  ? "bg-purple-600 border-purple-600 text-white"
                  : "bg-white border-slate-200 text-slate-600 hover:border-purple-300"
              }`}
            >
              {getLabel ? getLabel(opt) : opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function ExperimentFilters({
  search,
  setSearch,
  category,
  setCategory,
  ageGroup,
  setAgeGroup,
  difficulty,
  setDifficulty,
}) {
  const hasActiveFilters = Boolean(search || category || ageGroup || difficulty);

  const clearAll = () => {
    setSearch("");
    setCategory(null);
    setAgeGroup(null);
    setDifficulty(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-6">
      <div>
        <h4 className="text-sm font-semibold text-slate-700 mb-2">Search</h4>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search experiments..."
            className="w-full pl-9 pr-8 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <ToggleGroup label="Category" options={CATEGORIES} value={category} onChange={setCategory} />
      <ToggleGroup
        label="Age Group"
        options={AGE_GROUPS}
        value={ageGroup}
        onChange={setAgeGroup}
        getLabel={(opt) => `${opt.emoji} ${opt.label}`}
      />
      <ToggleGroup label="Difficulty" options={DIFFICULTY_LEVELS} value={difficulty} onChange={setDifficulty} />

      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearAll}
          className="w-full text-sm font-medium text-purple-600 hover:text-purple-700 py-2 border-t border-slate-100"
        >
          Clear all filters
        </button>
      )}
    </div>
  );
}
