import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowLeft,
  ShieldCheck,
  BookOpen,
  Users,
  Sparkles,
  ArrowRight,
  Fingerprint,
  CheckCircle2,
} from "lucide-react";

function Login() {
  
  const [role, setRole] = useState("Student");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [error, setError] = useState("");
const [loading, setLoading] = useState(false);

  const roles = ["Student", "Coordinator", "HOD"];
  const handleLogin = async (e) => {
  e.preventDefault();

  setError("");
  setLoading(true);

  try {
    const response = await axios.post(
      "http://localhost:5000/api/auth/login",
      {
        email,
        password,
      }
    );

    const { token, user } = response.data;

    if (user.role !== role.toLowerCase()) {
      setError("This account does not match the selected role.");
      return;
    }

    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    if (user.role === "student") {
      navigate("/student/dashboard");
    } else if (user.role === "coordinator") {
      navigate("/coordinator/dashboard");
    } else if (user.role === "hod") {
      navigate("/hod/dashboard");
    }

  } catch (error) {
    setError(
      error.response?.data?.message || "Login failed. Please try again."
    );
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-[#f4f7fc] lg:grid lg:grid-cols-[1.05fr_0.95fr]">

      {/* LEFT — BRANDING */}
      <section className="relative hidden min-h-screen overflow-hidden bg-[#08152f] px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">

        <div className="absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-blue-600/20 blur-[100px]" />
        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-indigo-600/20 blur-[100px]" />

        <div className="absolute right-0 top-0 h-full w-full opacity-[0.06]"
          style={{
            backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <Link to="/" className="relative z-10 flex w-fit items-center gap-3">
          <div className="rounded-2xl bg-blue-500 p-3 shadow-lg shadow-blue-500/30">
            <GraduationCap size={29} />
          </div>
          <span className="text-2xl font-bold tracking-tight">
            Skill<span className="text-blue-400">Sphere</span>
          </span>
        </Link>

        <div className="relative z-10 max-w-xl py-14">

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-4 py-2 text-xs font-semibold tracking-wide text-blue-200">
            <Sparkles size={14} />
            RCSS TRAINING MANAGEMENT PORTAL
          </div>

          <h1 className="text-5xl font-bold leading-[1.15] tracking-tight xl:text-6xl">
            Learn today.
            <span className="mt-2 block bg-gradient-to-r from-blue-300 to-indigo-300 bg-clip-text text-transparent">
              Lead tomorrow.
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-slate-300">
            Your journey towards future-ready skills starts here.
            Discover learning opportunities, track your progress,
            and achieve more with SkillSphere.
          </p>

          {/* Feature panel */}
          <div className="mt-12 space-y-4">

            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-sm">
              <div className="rounded-xl bg-blue-500/20 p-3 text-blue-300">
                <BookOpen size={23} />
              </div>
              <div>
                <p className="font-semibold">Structured Programmes</p>
                <p className="mt-1 text-sm text-slate-400">
                  Industry-focused academic training
                </p>
              </div>
              <CheckCircle2 className="ml-auto text-blue-400" size={20} />
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-sm">
              <div className="rounded-xl bg-indigo-500/20 p-3 text-indigo-300">
                <Users size={23} />
              </div>
              <div>
                <p className="font-semibold">Progress & Performance</p>
                <p className="mt-1 text-sm text-slate-400">
                  Everything you need in one place
                </p>
              </div>
              <CheckCircle2 className="ml-auto text-indigo-300" size={20} />
            </div>

          </div>

          {/* Decorative dashboard preview */}
          <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.07] p-5 shadow-2xl backdrop-blur-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400">YOUR LEARNING JOURNEY</p>
                <p className="mt-1 text-lg font-semibold">One platform. Endless possibilities.</p>
              </div>
              <div className="rounded-xl bg-blue-500/20 p-3 text-blue-300">
                <Fingerprint size={25} />
              </div>
            </div>
            <div className="mt-5 flex gap-2">
              <div className="h-1.5 flex-1 rounded-full bg-blue-400" />
              <div className="h-1.5 flex-1 rounded-full bg-blue-400/60" />
              <div className="h-1.5 flex-1 rounded-full bg-white/15" />
              <div className="h-1.5 flex-1 rounded-full bg-white/15" />
            </div>
          </div>
        </div>

        <p className="relative z-10 text-xs tracking-wide text-slate-500">
          © 2026 SkillSphere · Rajagiri College of Social Sciences
        </p>
      </section>

      {/* RIGHT — LOGIN */}
      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10 lg:px-12">

        <div className="w-full max-w-[440px]">

          <Link
            to="/"
            className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

          {/* Mobile branding */}
          <div className="mb-9 lg:hidden">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-blue-600 p-3 text-white shadow-lg shadow-blue-600/20">
                <GraduationCap size={27} />
              </div>
              <span className="text-2xl font-bold tracking-tight text-slate-900">
                Skill<span className="text-blue-600">Sphere</span>
              </span>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              RCSS Training Management Portal
            </p>
          </div>

          {/* Login card */}
          <div className="rounded-[28px] border border-slate-200/80 bg-white p-7 shadow-[0_20px_70px_-25px_rgba(15,23,42,0.18)] sm:p-10">

            <div className="mb-8">
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <LockKeyhole size={23} />
              </div>

              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
                Welcome to SkillSphere
              </p>

              <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                Sign in to your account
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Enter your credentials to continue to your portal.
              </p>
            </div>

            {/* Role selection */}
            <div className="mb-7">
              <label className="mb-3 block text-sm font-semibold text-slate-700">
                Continue as
              </label>

              <div className="grid grid-cols-3 gap-2 rounded-2xl bg-slate-100 p-1.5">
                {roles.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setRole(item)}
                    className={`rounded-xl px-2 py-3 text-sm font-semibold transition-all duration-200 ${
                      role === item
                        ? "bg-white text-blue-700 shadow-md shadow-slate-200/70"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Form */}
            <form className="space-y-5" onSubmit={handleLogin}>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email address
                </label>

                <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50/70 px-4 transition-all focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10">
                  <Mail size={19} className="shrink-0 text-slate-400" />
                  <input
                    type="email"
                    value={email}
onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full bg-transparent px-3.5 py-3.5 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="block text-sm font-semibold text-slate-700">
                    Password
                  </label>
                </div>

                <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50/70 px-4 transition-all focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10">
                  <LockKeyhole size={19} className="shrink-0 text-slate-400" />

                  <input
                    type={showPassword ? "text" : "password"}
                     value={password}
  onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full bg-transparent px-3.5 py-3.5 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-slate-400 transition hover:text-slate-700"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-600/25 active:translate-y-0"
              >
               {loading ? "Signing in..." : `Sign in as ${role}`}
               
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </button>

            </form>
            {error && (
  <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
    {error}
  </div>
)}

            {/* Security note */}
            <div className="mt-7 flex items-start gap-3 rounded-xl bg-emerald-50/70 p-4">
              <ShieldCheck className="mt-0.5 shrink-0 text-emerald-600" size={20} />
              <p className="text-xs leading-5 text-slate-600">
                Your account is protected. This portal is intended for authorised
                RCSS students and staff only.
              </p>
            </div>

          </div>

          <p className="mt-7 text-center text-xs text-slate-400">
            © 2026 SkillSphere · All rights reserved
          </p>

        </div>
      </section>
    </div>
  );
}

export default Login;
