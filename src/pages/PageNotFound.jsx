import { Link } from "react-router-dom";
import { ArrowLeft, FlaskConical } from "lucide-react";

export default function PageNotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-32 text-center">
      <FlaskConical className="w-12 h-12 text-slate-300 mx-auto mb-4" />
      <h1 className="text-5xl font-bold text-slate-900 mb-2">404</h1>
      <p className="text-lg text-slate-500 mb-8">This page fizzled out of existence.</p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-medium px-5 py-2.5 rounded-full transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to home
      </Link>
    </div>
  );
}
