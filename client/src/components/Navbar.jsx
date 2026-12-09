import { Layers3, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="site-nav sticky top-0 z-50 w-full border-b border-slate-200/70 bg-white/95 backdrop-blur-xl">
      <div className="site-nav-inner mx-auto flex h-[82px] w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="site-brand flex items-center gap-3">
          <div className="site-brand-mark flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 shadow-lg shadow-blue-200">
            <Layers3 size={24} strokeWidth={2.2} color="white" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
              SkillSphere<span className="text-blue-600">.</span>
            </h1>
            <p className="text-[11px] font-medium tracking-wide text-slate-500">
              RCSS TRAINING PORTAL
            </p>
          </div>
        </Link>

        <div className="site-nav-links hidden md:flex items-center gap-10 text-sm font-semibold text-slate-600">
          <a href="#home" className="site-nav-link transition-colors duration-300 hover:text-blue-600">Home</a>
          <a href="#programmes" className="site-nav-link transition-colors duration-300 hover:text-blue-600">Programmes</a>
          <a href="#about" className="site-nav-link transition-colors duration-300 hover:text-blue-600">About</a>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/register"
            className="site-nav-cta group inline-flex items-center justify-center gap-2 rounded-xl bg-[#061b43] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700"
          >
            Register
          </Link>
          <Link
            to="/login"
            className="site-nav-cta group inline-flex items-center justify-center gap-2 rounded-xl bg-[#061b43] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700"
          >
            Login
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;