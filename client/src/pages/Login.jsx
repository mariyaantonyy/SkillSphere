import { API_BASE_URL } from "../api.js";

import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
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
  ArrowRight,
  CheckCircle2,
  Building2,
  Sparkles,
  Activity,
  Zap,
  BarChart3,
  Layers3,
} from "lucide-react";

function Login() {
  const [role, setRole] = useState("Student");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const roles = ["Student", "Coordinator", "HOD"];

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        API_BASE_URL + "/api/auth/login",
        { email, password }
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
        error.response?.data?.message ||
        "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page min-h-screen w-full overflow-hidden bg-[#f8f8ff] text-slate-900 lg:grid lg:grid-cols-[1.12fr_0.88fr]">

      {/* LEFT PANEL */}
      <section className="relative hidden min-h-screen flex-col justify-between overflow-hidden bg-gradient-to-br from-[#f4f2ff] via-[#f0f2ff] to-[#e8eaff] px-10 py-9 lg:flex xl:px-16">

        {/* Background decorations */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-40 -top-36 h-[500px] w-[500px] rounded-full bg-violet-300/30 blur-[110px]" />
          <div className="absolute right-0 top-1/4 h-[420px] w-[420px] rounded-full bg-blue-300/30 blur-[120px]" />
          <div className="absolute -bottom-48 left-1/4 h-[500px] w-[500px] rounded-full bg-pink-200/40 blur-[120px]" />

          <div
            className="absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(99,102,241,.06) 1px, transparent 1px),
                linear-gradient(90deg, rgba(99,102,241,.06) 1px, transparent 1px)
              `,
              backgroundSize: "48px 48px",
            }}
          />
        </div>

        {/* Decorative circles */}
        <div className="pointer-events-none absolute right-[-90px] top-[15%] h-64 w-64 rounded-full border border-violet-300/40" />
        <div className="pointer-events-none absolute right-[-45px] top-[20%] h-44 w-44 rounded-full border border-blue-300/40" />

        {/* Brand */}
        <Link to="/" className="relative z-10 flex w-fit items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#6478f5] to-[#9065e9] text-white shadow-lg shadow-violet-300/40">
            <Layers3 size={26} />
          </div>

          <span className="text-[28px] font-extrabold tracking-tight text-[#18234b]">
            Skill<span className="bg-gradient-to-r from-[#6478f5] to-[#9b65e9] bg-clip-text text-transparent">Sphere</span>
          </span>
        </Link>

        {/* Main content */}
        <div className="relative z-10 my-auto max-w-[650px] py-12">

          {/* Badge */}
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-violet-200 bg-white/70 px-4 py-2.5 text-[11px] font-bold tracking-[0.13em] text-violet-700 shadow-sm backdrop-blur-xl">
            <GraduationCap size={16} className="text-violet-500" />
            RCSS TRAINING MANAGEMENT PORTAL
          </div>

          {/* Heading */}
          <h1 className="text-5xl font-extrabold leading-[1.12] tracking-tight text-[#172554] xl:text-[68px]">
            Learn today.
            <span className="mt-2 block bg-gradient-to-r from-[#6579f5] via-[#8667ed] to-[#b05bd5] bg-clip-text text-transparent">
              Lead tomorrow.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-[550px] text-base leading-8 text-slate-600 xl:text-lg">
            Your journey towards future-ready skills starts here. Discover learning opportunities, track your progress, and achieve more with SkillSphere.
          </p>

          {/* Feature cards */}
          <div className="mt-10 space-y-3">

            <div className="group flex items-center gap-4 rounded-2xl border border-white/90 bg-white/65 p-4 shadow-[0_8px_30px_rgba(79,70,229,0.045)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-100">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-indigo-100 text-indigo-600">
                <BookOpen size={24} />
              </div>

              <div>
                <p className="font-bold text-[#1e2b52]">Structured Programmes</p>
                <p className="mt-1 text-sm text-slate-500">
                  Industry-focused academic training
                </p>
              </div>

              <ArrowRight size={19} className="ml-auto text-violet-400 transition group-hover:translate-x-1" />
            </div>

            <div className="group flex items-center gap-4 rounded-2xl border border-white/90 bg-white/65 p-4 shadow-[0_8px_30px_rgba(79,70,229,0.045)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-100">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-100 to-purple-100 text-violet-600">
                <Activity size={24} />
              </div>

              <div>
                <p className="font-bold text-[#1e2b52]">Progress & Performance</p>
                <p className="mt-1 text-sm text-slate-500">
                  Everything you need in one place
                </p>
              </div>

              <ArrowRight size={19} className="ml-auto text-violet-400 transition group-hover:translate-x-1" />
            </div>

            <div className="group flex items-center gap-4 rounded-2xl border border-white/90 bg-white/65 p-4 shadow-[0_8px_30px_rgba(79,70,229,0.045)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-100">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-pink-100 to-violet-100 text-purple-600">
                <Building2 size={24} />
              </div>

              <div>
                <p className="font-bold text-[#1e2b52]">One platform. Endless possibilities.</p>
                
              </div>

              <ArrowRight size={19} className="ml-auto text-violet-400 transition group-hover:translate-x-1" />
            </div>

          </div>

          {/* Mini highlights */}
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-violet-200/70 pt-6">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
              <Zap size={15} className="text-violet-500" />
              Smarter Learning
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
              <ShieldCheck size={15} className="text-blue-500" />
              Secure Access
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
              <BarChart3 size={15} className="text-purple-500" />
              Real-time Progress
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="relative z-10 text-xs tracking-wide text-slate-500">
          © 2026 SkillSphere. All rights reserved. · Rajagiri College of Social Sciences
        </p>

      </section>

      {/* RIGHT PANEL */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#fbfaff] px-5 py-10 sm:px-8 lg:bg-white">

        {/* Soft background decorations */}
        <div className="pointer-events-none absolute -right-36 -top-36 h-[450px] w-[450px] rounded-full bg-violet-100/70 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 h-[400px] w-[400px] rounded-full bg-blue-100/70 blur-3xl" />

        <div className="relative z-10 w-full max-w-[450px]">

          {/* Back link */}
          <Link
            to="/"
            className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-violet-600"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

          {/* Mobile branding */}
          <div className="mb-8 lg:hidden">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#6478f5] to-[#9065e9] text-white shadow-lg shadow-violet-200">
                <Layers3 size={24} />
              </div>

              <span className="text-2xl font-extrabold text-[#18234b]">
                Skill<span className="text-violet-600">Sphere</span>
              </span>
            </div>

            <p className="mt-3 text-sm text-slate-500">
              RCSS Training Management Portal
            </p>
          </div>

          {/* LOGIN CARD */}
          <div className="rounded-[30px] border border-violet-100 bg-white/95 p-6 shadow-[0_25px_80px_rgba(91,79,164,0.12)] backdrop-blur-xl sm:p-9">

            {/* Heading */}
            <div className="mb-8">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-100 to-blue-100 text-violet-600 shadow-sm">
                <LockKeyhole size={23} />
              </div>

              <div className="mb-2 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <p className="text-[10px] font-bold tracking-[0.2em] text-violet-600">
                  YOUR SPACE. YOUR GROWTH.
                </p>
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight text-[#172554] sm:text-[36px]">
                Welcome back<span className="text-violet-500">!</span>
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Sign in to access your SkillSphere dashboard and continue your journey.
              </p>
            </div>

            {/* Role selection */}
            <div className="mb-7">
              <label className="mb-3 block text-sm font-bold text-slate-800">
                Choose your portal
              </label>

              <div className="grid grid-cols-3 gap-2.5">
                {roles.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setRole(item)}
                    className={`relative flex min-h-[100px] flex-col items-center justify-center gap-3 rounded-2xl border px-2 transition-all duration-300 ${
                      role === item
                        ? "border-violet-400 bg-gradient-to-b from-violet-50 to-blue-50 text-violet-700 shadow-[0_5px_20px_rgba(139,92,246,0.10)]"
                        : "border-slate-200 bg-white text-slate-500 hover:border-violet-200 hover:bg-violet-50/40"
                    }`}
                  >
                    {item === "Student" ? (
                      <GraduationCap size={26} strokeWidth={1.8} />
                    ) : item === "Coordinator" ? (
                      <Users size={26} strokeWidth={1.8} />
                    ) : (
                      <ShieldCheck size={26} strokeWidth={1.8} />
                    )}

                    <span className="text-[11px] font-bold">
                      {item === "Coordinator" ? "Resource Person" : item}
                    </span>

                    {role === item && (
                      <CheckCircle2
                        size={14}
                        className="absolute right-2 top-2 text-violet-600"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Login form */}
            <form onSubmit={handleLogin} className="space-y-5">

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-800">
                  Email address
                </label>

                <div className="flex items-center rounded-xl border border-slate-200 bg-[#fafaff] px-4 transition duration-200 focus-within:border-violet-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-violet-500/10">
                  <Mail size={19} className="shrink-0 text-violet-400" />

                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="info@skillsphere.com"
                    className="w-full bg-transparent px-3.5 py-4 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="mb-2 block text-sm font-bold text-slate-800">
                  Password
                </label>

                <div className="flex items-center rounded-xl border border-slate-200 bg-[#fafaff] px-4 transition duration-200 focus-within:border-violet-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-violet-500/10">
                  <LockKeyhole size={19} className="shrink-0 text-violet-400" />

                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-transparent px-3.5 py-4 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-slate-400 transition hover:text-violet-600"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              {/* Sign in */}
              <button
                type="submit"
                disabled={loading}
                className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-[#6578ef] via-[#7968ec] to-[#9565df] py-4 text-sm font-bold text-white shadow-[0_8px_25px_rgba(124,99,230,0.25)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(124,99,230,0.35)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <span className="relative z-10">
                  {loading ? "Signing in..." : `Sign in as ${role}`}
                </span>

                {!loading && (
                  <ArrowRight
                    size={18}
                    className="relative z-10 transition duration-300 group-hover:translate-x-1"
                  />
                )}

                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition duration-700 group-hover:translate-x-full" />
              </button>

            </form>

            {/* Security note */}
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-100 bg-emerald-50/70 p-3.5">
              <ShieldCheck size={19} className="mt-0.5 shrink-0 text-emerald-600" />

              <p className="text-[11px] leading-5 text-slate-500">
                Your account is protected. This portal is intended for authorised RCSS students and staff only.
              </p>
            </div>

            {/* Card footer */}
            <div className="mt-5 flex items-center justify-center border-t border-slate-100 pt-4">
              <p className="text-[10px] text-slate-400">
                © 2026 SkillSphere. All rights reserved.
              </p>
            </div>

          </div>

          <p className="mt-12 text-center text-[10px] font-medium tracking-[0.12em] text-slate-400">
            RAJAGIRI COLLEGE OF SOCIAL SCIENCES · KOCHI
          </p>

        </div>
      </section>
    </div>
  );
}

export default Login;
