import { Link } from "react-router-dom";
import { FlaskConical } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 font-bold text-lg text-white mb-3">
            <FlaskConical className="w-6 h-6 text-purple-400" />
            StemWorks
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            Free, hands-on science experiments that make learning fun for curious minds of every age.
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link to="/experiments" className="hover:text-white transition-colors">Experiments</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">About</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Age Groups</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/experiments?age=kids" className="hover:text-white transition-colors">Kids (5–10)</Link></li>
            <li><Link to="/experiments?age=teens" className="hover:text-white transition-colors">Teens (11+)</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} StemWorks. Making science accessible to everyone.
      </div>
    </footer>
  );
}
