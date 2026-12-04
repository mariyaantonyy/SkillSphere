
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
} from "lucide-react";

function Login() {
  const [role, setRole] = useState("Student");
  const [showPassword, setShowPassword] = useState(false);

  const roles = ["Student", "Coordinator", "HOD"];

  return (
    <div className="min-h-screen bg-slate-50 lg:grid lg:grid-cols-2">

      {/* Left branding section */}
      <section className="relative hidden min-h-screen overflow-hidden bg-[#07142e] px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">

        <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />

        <Link to="/" className="relative z-10 flex w-fit items-center gap-3">
          <div className="rounded-xl bg-blue-600 p-2.5">
            <GraduationCap size={30} />
          </div>
          <span className="text-2xl font-bold tracking-tight">
            Skill<span className="text-blue-400">Sphere</span>
          </span>
        </Link>

        <div className="relative z-10 max-w-xl py-16">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm font-medium text-blue-200">
            <span className="h-2 w-2 rounded-full bg-blue-400" />
            RCSS Training Management Portal
          </span>

          <h1 className="text-4xl font-bold leading-tight tracking-tight xl:text-5xl">
            Empowering Learning.
            <span className="mt-2 block text-blue-400">
              Inspiring Growth.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-slate-300 xl:text-lg">
            A unified platform to manage academic training, track student
            progress, and build future-ready skills.
          </p>

          <div className="mt-10 grid max-w-lg grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <BookOpen className="mb-3 text-blue-400" size={24} />
              <p className="font-semibold">Structured Learning</p>
              <p className="mt-1 text-sm text-slate-400">
                Organised training programmes
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <Users className="mb-3 text-blue-400" size={24} />
              <p className="font-semibold">Student Growth</p>
              <p className="mt-1 text-sm text-slate-400">
                Progress and performance tracking
              </p>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-sm text-slate-400">
          © 2026 SkillSphere · Rajagiri College of Social Sciences
        </p>
      </section>

      {/* Right login section */}
      <section className="flex min-h-screen items-center justify-center px-5 py-12 sm:px-10">

        <div className="w-full max-w-md">

          <Link
            to="/"
            className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

          <div className="mb-8 lg:hidden">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-blue-600 p-2.5 text-white">
                <GraduationCap size={28} />
              </div>
              <span className="text-2xl font-bold text-slate-900">
                Skill<span className="text-blue-600">Sphere</span>
              </span>
            </div>
            <p className="text-sm text-slate-500">
              RCSS Training Management Portal
            </p>
          </div>

          <div className="mb-8">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
              Welcome to SkillSphere
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              Welcome back!
            </h2>
            <p className="mt-2 text-slate-500">
              Sign in to access your training portal.
            </p>
          </div>

          {/* Role selection */}
          <div className="mb-7">
            <label className="mb-3 block text-sm font-semibold text-slate-700">
              Select your role
            </label>

            <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-100 p-1.5">
              {roles.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setRole(item)}
                  className={`rounded-lg px-2 py-3 text-sm font-semibold transition-all ${
                    role === item
                      ? "bg-white text-blue-700 shadow-sm ring-1 ring-slate-200"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Login form UI */}
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Email address
              </label>
              <div className="flex items-center rounded-xl border border-slate-200 bg-white px-4 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10">
                <Mail size={19} className="text-slate-400" />
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full border-0 bg-transparent px-3 py-3.5 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Password
              </label>
              <div className="flex items-center rounded-xl border border-slate-200 bg-white px-4 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10">
                <LockKeyhole size={19} className="text-slate-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="w-full border-0 bg-transparent px-3 py-3.5 text-sm text-slate-800 outline-none placeholder:text-slate-400"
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
              type="button"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 active:scale-[0.99]"
            >
              Sign in as {role}
            </button>

          </form>

          <div className="mt-7 flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <ShieldCheck className="mt-0.5 shrink-0 text-emerald-600" size={20} />
            <p className="text-xs leading-5 text-slate-500">
              This portal is intended for authorised RCSS students and
              staff. Contact your administrator if you need account assistance.
            </p>
          </div>

          <p className="mt-8 text-center text-xs text-slate-400">
            © 2026 SkillSphere · All rights reserved
          </p>

        </div>
      </section>
    </div>
  );
}

export default Login;
