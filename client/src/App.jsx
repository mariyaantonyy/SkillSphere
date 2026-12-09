
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import CoordinatorDashboard from "./pages/CoordinatorDashboard";
import HODDashboard from "./pages/HODDashboard";
import Register from "./pages/Register";

const CONTAINER = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";

function Home() {
  return (
    <div className="public-site min-h-screen w-full overflow-x-hidden bg-white text-slate-900">
      <Navbar />

      {/* HERO SECTION */}
      <section id="home" className="home-hero relative overflow-hidden bg-[#061b43]">

        {/* Background grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />

        {/* Background glow */}
        <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-blue-500/20 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 -left-20 h-[400px] w-[400px] rounded-full bg-violet-600/20 blur-[120px]" />

        <div
          className={`${CONTAINER} home-hero-inner relative grid min-h-[85vh] items-center gap-12 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-24`}
        >

          {/* HERO LEFT */}
          <div className="home-hero-copy w-full max-w-2xl">

            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-blue-300/20 bg-blue-400/10 px-4 py-2">
              <span className="h-2 w-2 shrink-0 rounded-full bg-cyan-400" />
              <span className="text-xs font-semibold tracking-wider text-blue-100">
                RCSS TRAINING MANAGEMENT PORTAL
              </span>
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
              Welcome to
              <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                SkillSphere.
              </span>
            </h1>

            <p className="mt-7 text-lg font-medium leading-8 text-blue-100">
              Connecting Students. Empowering Skills.
            </p>

            <p className="mt-3 max-w-lg text-base leading-8 text-slate-300">
              Discover learning opportunities, develop industry-ready
              skills and track your training journey — all in one place.
            </p>

            {/* Buttons */}
            <div className="home-hero-actions mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/register"
                className="group flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-blue-950/30 transition hover:-translate-y-1"
              >
                Register as Student
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <a
                href="#programmes"
                className="rounded-xl border border-white/25 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Explore Programmes
              </a>
            </div>

            {/* Highlights */}
            <div className="home-hero-highlights mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-white/15 pt-7">
              <div>
                <h3 className="text-xl font-bold text-white">Learn</h3>
                <p className="mt-1 text-xs text-blue-200/60">
                  Beyond Classrooms
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white">Build</h3>
                <p className="mt-1 text-xs text-blue-200/60">
                  Practical Skills
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white">Grow</h3>
                <p className="mt-1 text-xs text-blue-200/60">
                  Every Day
                </p>
              </div>
            </div>
          </div>

          {/* HERO RIGHT */}
          <div className="home-hero-visual relative mx-auto w-full max-w-[500px] lg:ml-auto lg:mr-0">

            <div className="pointer-events-none absolute inset-8 rounded-full bg-blue-500/20 blur-[90px]" />

            {/* Learning Card */}
            <div className="home-learning-card relative rounded-[28px] border border-white/15 bg-white/[0.08] p-6 shadow-2xl backdrop-blur-xl sm:p-9">

              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-blue-200/60">
                    YOUR LEARNING SPACE
                  </p>

                  <h2 className="mt-3 text-2xl font-bold text-white">
                    Learn. Build. Grow.
                  </h2>
                </div>

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 text-2xl text-white">
                  ✦
                </div>
              </div>

              <div className="mt-7 space-y-4">

                {/* Cybersecurity */}
                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/20 text-2xl">
                    🛡️
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-white">
                      Cybersecurity
                    </h3>

                    <p className="mt-1 text-sm text-blue-200/60">
                      Explore digital security
                    </p>
                  </div>

                  <span className="shrink-0 text-xl text-blue-300">
                    ↗
                  </span>
                </div>

                {/* Artificial Intelligence */}
                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/20 text-2xl">
                    ✨
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-white">
                      Artificial Intelligence
                    </h3>

                    <p className="mt-1 text-sm text-blue-200/60">
                      Discover intelligent technology
                    </p>
                  </div>

                  <span className="shrink-0 text-xl text-violet-300">
                    ↗
                  </span>
                </div>

                {/* Journey highlight */}
                <div className="rounded-2xl border border-cyan-300/20 bg-cyan-400/10 p-5">
                  <p className="text-xs font-bold tracking-widest text-cyan-200">
                    YOUR JOURNEY STARTS HERE
                  </p>

                  <p className="mt-2 text-lg font-semibold text-white">
                    Turn your potential into progress.
                  </p>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="home-future-badge absolute -right-3 top-12 hidden rounded-xl border border-white/15 bg-[#102c5c] px-5 py-4 shadow-xl sm:block">
              <p className="text-[10px] tracking-widest text-blue-200/60">
                THE FUTURE
              </p>

              <p className="mt-1 font-bold text-white">
                Starts with you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAMMES */}
      <section
        id="programmes"
        className="scroll-mt-20 bg-white py-20 sm:py-24 lg:py-28"
      >
        <div className={CONTAINER}>

          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-600">
              What You Can Explore
            </p>

            <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Explore Our Programmes
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-500">
              Build relevant knowledge and develop practical skills
              through our specialised training programmes.
            </p>
          </div>

          <div className="mt-14 grid items-stretch gap-8 lg:grid-cols-2">

            {/* Cybersecurity Card */}
            <div className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl sm:p-10">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-3xl">
                🛡️
              </div>

              <h3 className="mt-7 text-2xl font-bold text-slate-900">
                Cybersecurity
              </h3>

              <p className="mt-4 flex-1 leading-8 text-slate-500">
                Explore digital security, understand cyber threats
                and develop the skills needed to protect modern systems.
              </p>

              <Link
                to="/login"
                className="mt-7 inline-flex w-fit items-center gap-2 font-bold text-blue-600 transition-all group-hover:gap-4"
              >
                Explore Programme <span>→</span>
              </Link>
            </div>

            {/* AI/ML Card */}
            <div className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-violet-200 hover:shadow-xl sm:p-10">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-3xl">
                ✨
              </div>

              <h3 className="mt-7 text-2xl font-bold text-slate-900">
                Artificial Intelligence & Machine Learning
              </h3>

              <p className="mt-4 flex-1 leading-8 text-slate-500">
                Discover intelligent systems, explore machine learning
                concepts and understand the technologies shaping tomorrow.
              </p>

              <Link
                to="/login"
                className="mt-7 inline-flex w-fit items-center gap-2 font-bold text-violet-600 transition-all group-hover:gap-4"
              >
                Explore Programme <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="home-about scroll-mt-20 bg-[#f4f7ff] py-20 sm:py-24 lg:py-28"
      >
        <div
          className={`${CONTAINER} home-about-inner grid items-center gap-10 lg:grid-cols-2 lg:gap-20`}
        >

          <div className="home-about-heading">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-600">
              About SkillSphere
            </p>

            <h2 className="mt-5 max-w-[700px] text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
              A smarter way to manage your learning journey.
            </h2>
          </div>

          <div className="home-about-copy max-w-2xl">
            <p className="text-lg leading-9 text-slate-600">
              SkillSphere is the RCSS training portal designed to bring
              students, resource persons and academic coordinators
              together in one organised learning environment.
            </p>

            <p className="mt-5 leading-8 text-slate-500">
              From programme participation and attendance tracking
              to evaluations and feedback, SkillSphere makes training
              progress easier to manage and follow.
            </p>

            <Link
              to="/login"
              className="home-about-portal mt-8 inline-flex items-center gap-3 rounded-xl bg-[#061b43] px-7 py-4 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              Access Your Portal <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="home-footer bg-[#061b43] py-10">
        <div
          className={`${CONTAINER} home-footer-inner grid items-center gap-6 text-center md:grid-cols-3 md:text-left`}
        >

          <div>
            <h3 className="text-lg font-bold text-white">
              SkillSphere.
            </h3>

            <p className="mt-1 text-sm text-blue-200/60">
              RCSS Training Portal
            </p>
          </div>

          <p className="text-sm text-blue-100/50 md:text-center">
            Connecting Students. Empowering Skills.
          </p>

          <p className="text-xs text-blue-100/40 md:text-right">
            © 2026 SkillSphere. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/coordinator/dashboard" element={<CoordinatorDashboard />} />
        <Route path="/hod/dashboard" element={<HODDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
