import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { getExperimentImage } from "../lib/experiment-images";
import { CATEGORIES, DIFFICULTY_LEVELS } from "../lib/experiments-data";

const DIFFICULTY_STYLES = {
  green: "bg-green-100 text-green-700",
  amber: "bg-amber-100 text-amber-700",
  red: "bg-red-100 text-red-700",
};

export default function ExperimentCard({ experiment, index = 0 }) {
  const category = CATEGORIES.find((c) => c.id === experiment.category);
  const difficulty = DIFFICULTY_LEVELS.find((d) => d.id === experiment.difficulty);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: Math.min(index, 6) * 0.05 }}
    >
      <Link
        to={`/experiments/${experiment.id}`}
        className="group block h-full bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
      >
        <div className="aspect-[4/3] overflow-hidden bg-slate-100">
          <img
            src={getExperimentImage(experiment.image)}
            alt={experiment.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        </div>
        <div className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-purple-600">
              {category?.label}
            </span>
            {difficulty && (
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${DIFFICULTY_STYLES[difficulty.color]}`}>
                {difficulty.label}
              </span>
            )}
          </div>
          <h3 className="font-semibold text-slate-900 mb-1 line-clamp-2">{experiment.title}</h3>
          <p className="text-sm text-slate-500 line-clamp-2 mb-3">{experiment.description}</p>
          <div className="flex items-center gap-1 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            {experiment.duration}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
