
import { GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <GraduationCap size={25} color="white" />
          </div>

          <div>
            <h1 className="text-xl font-bold text-slate-900">
              SkillSphere
            </h1>
            <p className="text-xs text-slate-500">
              RCSS Training Portal
            </p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#home" className="hover:text-blue-600">Home</a>
          <a href="#programmes" className="hover:text-blue-600">Programmes</a>
          <a href="#about" className="hover:text-blue-600">About</a>
        </div>
<Link
  to="/login"
  className="bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700"
>
  Login
</Link>

      </div>
    </nav>
  );
}

export default Navbar;
