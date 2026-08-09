import { Link } from "react-router-dom";
import Settings from "./Settings";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-surface/80 backdrop-blur-xl border-b border-line transition-colors duration-500">
      <div className="mx-auto max-w-7xl px-5 h-14 flex items-center justify-between sm:px-6">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 text-white flex items-center justify-center font-bold text-sm shadow-lg shadow-brand-500/30 group-hover:shadow-brand-500/50 group-hover:scale-105 transition-all duration-300">
            AB
          </div>
          <span className="font-semibold text-ink transition-colors duration-300">ABTalks</span>
        </Link>
        <Settings />
      </div>
    </nav>
  );
}
