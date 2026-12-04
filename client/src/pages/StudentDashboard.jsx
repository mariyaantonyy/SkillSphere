
import {
  LayoutDashboard,
  BookOpen,
  CalendarCheck,
  ClipboardList,
  MessageSquare,
  User,
  LogOut,
  Bell,
  GraduationCap,
  Clock
} from "lucide-react";

function StudentDashboard() {
  return (
    <div className="min-h-screen bg-slate-50 flex">

      {/* Sidebar */}
      <aside className="w-64 bg-slate-950 text-white min-h-screen hidden md:flex flex-col">

        <div className="p-6 flex items-center gap-3 border-b border-slate-800">
          <GraduationCap size={30} className="text-blue-400" />
          <div>
            <h1 className="font-bold text-xl">SkillSphere</h1>
            <p className="text-xs text-slate-400">Student Portal</p>
          </div>
        </div>

        <nav className="p-4 flex-1 space-y-2">

          <p className="text-xs text-slate-500 font-semibold px-3 py-2">
            MENU
          </p>

          <a href="#" className="flex items-center gap-3 p-3 rounded-lg bg-blue-600">
            <LayoutDashboard size={19} />
            Overview
          </a>

          <a href="#programme" className="flex items-center gap-3 p-3 rounded-lg text-slate-300 hover:bg-slate-800">
            <BookOpen size={19} />
            My Programme
          </a>

          <a href="#attendance" className="flex items-center gap-3 p-3 rounded-lg text-slate-300 hover:bg-slate-800">
            <CalendarCheck size={19} />
            Attendance
          </a>

          <a href="#evaluation" className="flex items-center gap-3 p-3 rounded-lg text-slate-300 hover:bg-slate-800">
            <ClipboardList size={19} />
            Evaluation
          </a>

          <a href="#feedback" className="flex items-center gap-3 p-3 rounded-lg text-slate-300 hover:bg-slate-800">
            <MessageSquare size={19} />
            Feedback
          </a>

          <a href="#profile" className="flex items-center gap-3 p-3 rounded-lg text-slate-300 hover:bg-slate-800">
            <User size={19} />
            My Profile
          </a>

        </nav>

        <div className="p-4 border-t border-slate-800">
          <button className="flex items-center gap-3 text-slate-400 hover:text-white p-3">
            <LogOut size={19} />
            Logout
          </button>
        </div>

      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 md:p-8">

        {/* Header */}
        <header className="flex justify-between items-center mb-8">

          <div>
            <p className="text-sm text-slate-500">
              Student Portal / Overview
            </p>

            <h2 className="text-2xl font-bold mt-2">
              Welcome back, Alex!
            </h2>

            <p className="text-slate-500 text-sm mt-1">
              Here's an overview of your training progress.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-3 bg-white border border-slate-200 rounded-xl">
              <Bell size={20} />
            </button>

            <div className="w-11 h-11 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold">
              A
            </div>
          </div>

        </header>

        {/* Statistics */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

          <div className="bg-white p-5 rounded-xl border border-slate-200">
            <BookOpen className="text-blue-600" size={25} />
            <p className="text-sm text-slate-500 mt-4">
              Enrolled Programme
            </p>
            <h3 className="text-xl font-bold mt-1">
              Cybersecurity
            </h3>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200">
            <CalendarCheck className="text-green-600" size={25} />
            <p className="text-sm text-slate-500 mt-4">
              Attendance
            </p>
            <h3 className="text-2xl font-bold mt-1">
              85%
            </h3>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200">
            <ClipboardList className="text-purple-600" size={25} />
            <p className="text-sm text-slate-500 mt-4">
              Evaluation Marks
            </p>
            <h3 className="text-2xl font-bold mt-1">
              82/100
            </h3>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200">
            <Clock className="text-orange-600" size={25} />
            <p className="text-sm text-slate-500 mt-4">
              Training Status
            </p>
            <h3 className="text-xl font-bold mt-1">
              In Progress
            </h3>
          </div>

        </div>

        {/* Programme */}
        <div id="programme" className="bg-white border border-slate-200 rounded-xl p-6 mb-6">

          <h3 className="font-bold text-lg">
            My Training Programme
          </h3>

          <div className="mt-5 flex flex-col md:flex-row md:items-center justify-between gap-4">

            <div>
              <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                Cybersecurity
              </span>

              <h4 className="text-xl font-bold mt-3">
                Cybersecurity Fundamentals
              </h4>

              <p className="text-sm text-slate-500 mt-2">
                Training Programme | RCSS
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-lg">
              <p className="text-xs text-slate-500">
                Training Progress
              </p>

              <p className="text-2xl font-bold mt-1">
                70%
              </p>

              <div className="w-48 bg-slate-200 h-2 rounded-full mt-2">
                <div className="bg-blue-600 h-2 rounded-full w-[70%]" />
              </div>
            </div>

          </div>
        </div>

        {/* Attendance and Evaluation */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">

          <div id="attendance" className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="font-bold text-lg">Attendance Overview</h3>

            <p className="text-slate-500 text-sm mt-2">
              Your current attendance percentage
            </p>

            <h2 className="text-4xl font-bold text-green-600 mt-5">
              85%
            </h2>

            <p className="text-sm text-slate-500 mt-2">
              17 out of 20 sessions attended
            </p>
          </div>

          <div id="evaluation" className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="font-bold text-lg">Evaluation Summary</h3>

            <p className="text-slate-500 text-sm mt-2">
              Your latest assessment performance
            </p>

            <h2 className="text-4xl font-bold text-purple-600 mt-5">
              82/100
            </h2>

            <p className="text-sm text-slate-500 mt-2">
              Assessment score
            </p>
          </div>

        </div>

        {/* Feedback */}
        <div id="feedback" className="bg-white border border-slate-200 rounded-xl p-6">

          <h3 className="font-bold text-lg">
            Training Feedback
          </h3>

          <p className="text-slate-500 text-sm mt-2">
            Share your experience and help us improve future training programmes.
          </p>

          <button className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold">
            Submit Feedback
          </button>

        </div>

      </main>
    </div>
  );
}

export default StudentDashboard;
