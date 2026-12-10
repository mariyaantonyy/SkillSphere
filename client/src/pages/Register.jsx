import { API_BASE_URL } from "../api.js";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  GraduationCap,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  BookOpen,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Fingerprint,
  CheckCircle2,
  Layers3,
  Building2,
} from "lucide-react";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [registerNumber, setRegisterNumber] = useState("");
  const [department, setDepartment] = useState("BCA");
  const [programme, setProgramme] = useState("Cybersecurity");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await axios.post(
        API_BASE_URL + "/api/auth/register",
        {
          name,
          email,
          password,
          registerNumber,
          department,
        }
      );

      const loginResponse = await axios.post(
        API_BASE_URL + "/api/auth/login",
        {
          email,
          password,
        }
      );

      const { token, user } = loginResponse.data;

      await axios.post(
        API_BASE_URL + "/api/students/register-programme",
        { programme },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      alert("Registration successful!");
      navigate("/student/dashboard");

    } catch (err) {
      console.error("Registration error:", err);

      setError(
        err.response?.data?.message ||
        "Registration failed. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page min-h-screen bg-[#f1f7ff] lg:grid lg:grid-cols-[48fr_52fr]">

      {/* LEFT PANEL */}
      <section className="relative hidden min-h-screen overflow-hidden bg-[#061b43] px-14 py-8 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">

        {/* Background glow */}
        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-blue-600/20 blur-[110px]" />
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-violet-500/15 blur-[120px]" />

        {/* Background grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Brand */}
        <Link
          to="/"
className="relative z-10 flex w-fit items-center gap-3"        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 shadow-lg shadow-blue-500/40">
            <Layers3 size={26} strokeWidth={2} />
          </div>

          <span className="text-[28px] font-bold tracking-tight">
            Skill<span className="text-blue-400">Sphere</span>
          </span>
        </Link>

        {/* Main content */}
        <div className="relative z-10 mb-auto mt-0 w-full max-w-[620px] py-8">

          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-blue-300/20 bg-blue-500/15 px-4 py-2.5 text-sm font-medium tracking-wide text-blue-200">
            <span className="text-lg">✧</span>
            RCSS TRAINING MANAGEMENT PORTAL
          </div>

          <h1 className="text-5xl font-bold leading-[1.12] tracking-tight xl:text-[60px]">
            <span className="block text-white">
              Start your
            </span>
            <span className="mt-1 block bg-gradient-to-r from-violet-300 via-purple-400 to-fuchsia-500 bg-clip-text text-transparent">
              learning journey.
            </span>
          </h1>

         <p className="relative z-10 text-xs tracking-wide text-blue-200/50">
            Create your SkillSphere account and unlock opportunities
            to learn, grow, and build skills for the future.
          </p>

          {/* Feature cards */}
          <div className="mt-9 space-y-4">

            <div className="flex items-center gap-4 rounded-2xl border border-blue-300/15 bg-blue-400/[0.09] p-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600/40 text-blue-200">
                <BookOpen size={25} />
              </div>

              <div>
                <p className="font-semibold">
                  Explore Training Programmes
                </p>
                <p className="mt-1 text-sm text-blue-100/70">
                  Discover Cybersecurity and AI/ML learning paths
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-blue-300/15 bg-blue-400/[0.09] p-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-600/40 text-violet-200">
                <Fingerprint size={25} />
              </div>

              <div>
                <p className="font-semibold">
                  Track Your Progress
                </p>
                <p className="mt-1 text-sm text-blue-100/70">
                  Monitor attendance and evaluation performance
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-blue-300/15 bg-blue-400/[0.09] p-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-600/40 text-indigo-200">
                <GraduationCap size={25} />
              </div>

              <div>
                <p className="font-semibold">
                  Grow With SkillSphere
                </p>
                <p className="mt-1 text-sm text-blue-100/70">
                  Make every learning opportunity count
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Decorative sphere */}
        <div className="pointer-events-none absolute -bottom-52 -left-24 h-[350px] w-[350px] rounded-full bg-gradient-to-br from-blue-400 via-blue-700 to-indigo-950 opacity-90 shadow-[0_0_100px_rgba(37,99,235,0.35)]" />

        <p className="relative z-10 ml-20 text-xs tracking-wide text-blue-200/50">
          © 2026 SkillSphere · Rajagiri College of Social Sciences
        </p>

      </section>

      {/* RIGHT PANEL */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f1f7ff] px-5 py-8 sm:px-10">

        {/* Background shapes */}
        <div className="pointer-events-none absolute -right-32 -top-40 h-[420px] w-[420px] rounded-full bg-white/80" />
        <div className="pointer-events-none absolute -bottom-40 -left-32 h-[400px] w-[400px] rounded-full bg-blue-100/60 blur-2xl" />

        <div className="relative z-10 w-full max-w-[560px]">

          {/* Back link */}
          <Link
            to="/"
            className="mb-5 inline-flex items-center gap-3 text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            <ArrowLeft size={19} />
            Back to Home
          </Link>

          {/* Mobile branding */}
          <div className="mb-6 lg:hidden">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 p-3 text-white shadow-lg">
                <GraduationCap size={27} />
              </div>

              <span className="text-2xl font-bold text-slate-900">
                Skill<span className="text-blue-600">Sphere</span>
              </span>
            </div>

            <p className="mt-3 text-sm text-slate-500">
              RCSS Training Management Portal
            </p>
          </div>

          {/* Registration Card */}
          <div className="rounded-[26px] border border-white bg-white/95 px-6 py-7 shadow-[0_15px_60px_rgba(30,64,120,0.10)] sm:px-8 sm:py-8">

            {/* Heading */}
            <div className="mb-6">

              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <User size={23} />
              </div>

              <p className="mb-2 text-xs font-bold tracking-[0.2em] text-blue-500">
                YOUR FUTURE STARTS HERE
              </p>

              <h2 className="text-[32px] font-bold tracking-tight text-[#071b43]">
                Create your account
              </h2>

              <p className="mt-1.5 text-sm leading-6 text-slate-500">
                Join SkillSphere and take the next step in your learning journey.
              </p>
            </div>

            {/* Registration Form */}
            <form onSubmit={handleRegister} className="space-y-5">

              {/* Full Name */}
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                  Full Name
                </label>

                <div className="flex items-center rounded-xl border border-slate-200 bg-[#f5f8fd] px-3.5 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10">
                  <User size={19} className="shrink-0 text-slate-500" />

                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    required
                    className="w-full bg-transparent px-3 py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                  Email Address
                </label>

                <div className="flex items-center rounded-xl border border-slate-200 bg-[#f5f8fd] px-3.5 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10">
                  <Mail size={19} className="shrink-0 text-slate-500" />

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    required
                    className="w-full bg-transparent px-3 py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                  Password
                </label>

                <div className="flex items-center rounded-xl border border-slate-200 bg-[#f5f8fd] px-3.5 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10">
                  <Lock size={19} className="shrink-0 text-slate-500" />

                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a password"
                    required
                    className="w-full bg-transparent px-3 py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-slate-500 transition hover:text-blue-600"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                  Confirm Password
                </label>
                <div className="flex items-center rounded-xl border border-slate-200 bg-[#f5f8fd] px-3.5 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10">
                  <Lock size={19} className="shrink-0 text-slate-500" />
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    required
                    className="w-full bg-transparent px-3 py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>
              {/* Register Number */}
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                  Register Number
                </label>

                <div className="flex items-center rounded-xl border border-slate-200 bg-[#f5f8fd] px-3.5 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-500/10">
                  <Fingerprint size={19} className="shrink-0 text-slate-500" />

                  <input
                    type="text"
                    value={registerNumber}
                    onChange={(e) => setRegisterNumber(e.target.value)}
                    placeholder="Enter your register number"
                    required
                    className="w-full bg-transparent px-3 py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                  />
                </div>
              </div>

              {/* Department and Programme */}
              <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2">

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                    Department
                  </label>

                  <div className="flex items-center rounded-xl border border-slate-200 bg-[#f5f8fd] px-3">
                    <Building2 size={18} className="shrink-0 text-slate-500" />

                    <select
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full bg-transparent px-2 py-3 text-sm text-slate-700 outline-none"
                    >
                      <option value="BCA">BCA</option>
                      <option value="BSc CS">BSc Computer Science</option>
                      <option value="IMCA">IMCA</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                    Training Programme
                  </label>

                  <div className="flex items-center rounded-xl border border-slate-200 bg-[#f5f8fd] px-3">
                    <BookOpen size={18} className="shrink-0 text-slate-500" />

                    <select
                      value={programme}
                      onChange={(e) => setProgramme(e.target.value)}
                      className="w-full bg-transparent px-2 py-3 text-sm text-slate-700 outline-none"
                    >
                      <option value="Cybersecurity">Cybersecurity</option>
                      <option value="AI/ML">AI/ML</option>
                    </select>
                  </div>
                </div>

              </div>

              {/* Error */}
              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {error}
                </div>
              )}

              {/* Create Account */}
              <button
                type="submit"
                disabled={loading}
                className="group my-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3.5 font-semibold text-white shadow-lg shadow-blue-500/20 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/25 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? "Creating Account..." : "Create Account"}

                {!loading && (
                  <ArrowRight
                    size={19}
                    className="transition group-hover:translate-x-1"
                  />
                )}
              </button>

            </form>

            {/* Security note */}
            <div className="mt-4 flex items-start gap-2.5">
              <ShieldCheck
                size={19}
                className="mt-0.5 shrink-0 text-emerald-600"
              />

              <p className="text-xs leading-5 text-slate-500">
                Your information is protected and used only for authorised RCSS training activities.
              </p>
            </div>

            {/* Sign in link */}
            <div className="mt-5 border-t border-slate-100 pt-5 text-center">
              <p className="text-sm text-slate-500">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-blue-600 transition hover:text-violet-600"
                >
                  Sign in
                </Link>
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

export default Register;
