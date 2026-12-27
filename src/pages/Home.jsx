import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  FlaskConical,
  Atom,
  Leaf,
  Globe,
  Wrench,
  Telescope,
} from "lucide-react";
import {
  CATEGORIES,
  AGE_GROUPS,
  experiments,
  getExperimentsByAgeGroup,
  getExperimentsByCategory,
} from "../lib/experiments-data";
import { HERO_IMAGE } from "../lib/experiment-images";
import ExperimentCard from "../components/ExperimentCard";

const ICONS = { FlaskConical, Atom, Leaf, Globe, Wrench, Telescope };

export default function Home() {
  const featured = experiments.slice(0, 6);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={HERO_IMAGE} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/70 to-slate-900" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-28 sm:py-36 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-purple-200 text-sm font-medium mb-6 border border-white/20">
              About StemWorks
            </span>
            <h1 className="text-4xl sm:text-6xl font-bold text-white mb-6 leading-tight">
              Science made <span className="text-purple-400">hands-on</span>
            </h1>
            <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-10">
              A free library of curated science experiments for curious kids and teens — with clear
              instructions, real materials, and the science behind every discovery.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/experiments"
                className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-semibold px-6 py-3 rounded-full transition-colors"
              >
                Browse Experiments
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-full border border-white/20 transition-colors"
              >
                About Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Age Groups */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Science for Every Age</h2>
          <p className="text-slate-500">Pick the experiments that match your curiosity level.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {AGE_GROUPS.map((group) => {
            const count = getExperimentsByAgeGroup(group.id).length;
            return (
              <Link
                key={group.id}
                to={`/experiments?age=${group.id}`}
                className="group bg-white rounded-2xl border border-slate-200 p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
              >
                <div className="text-5xl mb-4">{group.emoji}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">{group.label}</h3>
                <p className="text-slate-500 mb-4">{count} experiments available</p>
                <span className="inline-flex items-center gap-1 text-purple-600 font-medium text-sm">
                  Explore
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Explore by Category</h2>
            <p className="text-slate-500">Six branches of science, thirty ways to explore them.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {CATEGORIES.map((cat, i) => {
              const Icon = ICONS[cat.icon];
              const count = getExperimentsByCategory(cat.id).length;
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                >
                  <Link
                    to={`/experiments?category=${cat.id}`}
                    className="flex flex-col items-center text-center gap-2 bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
                  >
                    <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-purple-600" />
                    </div>
                    <h3 className="font-semibold text-slate-900">{cat.label}</h3>
                    <p className="text-xs text-slate-400">{count} experiments</p>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Experiments */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Featured Experiments</h2>
            <p className="text-slate-500">A few favorites to get you started.</p>
          </div>
          <Link
            to="/experiments"
            className="hidden sm:inline-flex items-center gap-1 text-purple-600 font-medium hover:text-purple-700"
          >
            View All
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {featured.map((exp, i) => (
            <ExperimentCard key={exp.id} experiment={exp} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
