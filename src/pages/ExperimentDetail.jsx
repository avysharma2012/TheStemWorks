import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, FlaskConical } from "lucide-react";
import { getExperimentById, CATEGORIES, DIFFICULTY_LEVELS, AGE_GROUPS } from "../lib/experiments-data";
import { getExperimentImage } from "../lib/experiment-images";

const DIFFICULTY_STYLES = {
  green: "bg-green-100 text-green-700",
  amber: "bg-amber-100 text-amber-700",
  red: "bg-red-100 text-red-700",
};

export default function ExperimentDetail() {
  const { id } = useParams();
  const experiment = getExperimentById(id);

  if (!experiment) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <FlaskConical className="w-12 h-12 text-slate-300 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Experiment not found</h1>
        <p className="text-slate-500 mb-6">We couldn't find the experiment you're looking for.</p>
        <Link
          to="/experiments"
          className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-medium px-5 py-2.5 rounded-full transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to experiments
        </Link>
      </div>
    );
  }

  const category = CATEGORIES.find((c) => c.id === experiment.category);
  const difficulty = DIFFICULTY_LEVELS.find((d) => d.id === experiment.difficulty);
  const ageGroup = AGE_GROUPS.find((a) => a.id === experiment.ageGroup);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        to="/experiments"
        className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-purple-600 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to experiments
      </Link>

      <div className="relative rounded-2xl overflow-hidden mb-8 aspect-[21/9] bg-slate-100">
        <img
          src={getExperimentImage(experiment.image)}
          alt={experiment.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent" />
        <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
          {difficulty && (
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${DIFFICULTY_STYLES[difficulty.color]}`}>
              {difficulty.label}
            </span>
          )}
          {ageGroup && (
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/90 text-slate-700">
              {ageGroup.emoji} {ageGroup.label}
            </span>
          )}
          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-white/90 text-slate-700">
            <Clock className="w-3.5 h-3.5" />
            {experiment.duration}
          </span>
        </div>
      </div>

      <div className="mb-10">
        <span className="text-sm font-semibold uppercase tracking-wide text-purple-600">
          {category?.label}
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-1 mb-4">{experiment.title}</h1>
        <p className="text-lg text-slate-500 max-w-3xl">{experiment.description}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-4">Step-by-Step Instructions</h2>
            <ol className="space-y-4">
              {experiment.steps.map((step, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.08 }}
                  className="flex gap-4"
                >
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-600 text-white font-semibold flex items-center justify-center text-sm">
                    {i + 1}
                  </span>
                  <p className="text-slate-700 pt-1">{step}</p>
                </motion.li>
              ))}
            </ol>
          </section>

          <section className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-3">The Science Behind It</h2>
            <p className="text-slate-700 leading-relaxed">{experiment.scienceExplanation}</p>
          </section>

          <section className="bg-red-50 border border-red-200 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-3">Safety Tips</h2>
            <ul className="space-y-2">
              {experiment.safetyTips.map((tip, i) => (
                <li key={i} className="flex gap-2 text-slate-700">
                  <span className="text-red-500 mt-1">&#8226;</span>
                  {tip}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-6">
          <div className="lg:sticky lg:top-24 space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <h3 className="font-bold text-slate-900 mb-4">Materials Needed</h3>
              <ul className="space-y-2">
                {experiment.materials.map((m, i) => (
                  <li key={i} className="flex gap-2 text-slate-700 text-sm">
                    <span className="text-purple-500 mt-1">&#8226;</span>
                    {m}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6">
              <h3 className="font-bold text-slate-900 mb-4">Quick Info</h3>
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-slate-500">Duration</dt>
                  <dd className="font-medium text-slate-900">{experiment.duration}</dd>
                </div>
                <div className="flex justify-between items-center">
                  <dt className="text-slate-500">Difficulty</dt>
                  <dd>
                    {difficulty && (
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${DIFFICULTY_STYLES[difficulty.color]}`}>
                        {difficulty.label}
                      </span>
                    )}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Age Group</dt>
                  <dd className="font-medium text-slate-900">{ageGroup?.emoji} {ageGroup?.label}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Category</dt>
                  <dd className="font-medium text-slate-900">{category?.label}</dd>
                </div>
              </dl>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
