
import {
  LayoutDashboard,
  Users,
  BookOpen,
  CalendarCheck,
  ClipboardList,
  BarChart3,
  LogOut,
  GraduationCap,
  TrendingUp,
  UserCheck,
  Clock
} from "lucide-react";

function HODDashboard() {
  const stats = [
    {
      title: "Total Students",
      value: "120",
      icon: Users,
      color: "bg-blue-100 text-blue-600"
    },
    {
      title: "Active Programmes",
      value: "2",
      icon: BookOpen,
      color: "bg-purple-100 text-purple-600"
    },
    {
      title: "Average Attendance",
      value: "87.5%",
      icon: CalendarCheck,
      color: "bg-green-100 text-green-600"
    },
    {
      title: "Pending Evaluations",
      value: "15",
      icon: Clock,
      color: "bg-orange-100 text-orange-600"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex">

      {/* Sidebar */}
      <aside className="w-64 bg-slate-950 text-white p-6 flex flex-col">

        <div className="flex items-center gap-3 mb-12">
          <div className="bg-blue-600 p-2 rounded-lg">
            <GraduationCap size={25} />
          </div>
          <div>
            <h1 className="text-xl font-bold">SkillSphere</h1>
            <p className="text-xs text-slate-400">HOD Portal</p>
          </div>
        </div>

        <nav className="space-y-3 flex-1">

          <button className="w-full flex items-center gap-3 bg-blue-600 p-3 rounded-xl">
            <LayoutDashboard size={19} />
            Overview
          </button>

          <button className="w-full flex items-center gap-3 text-slate-300 hover:bg-slate-800 p-3 rounded-xl">
            <Users size={19} />
            Students
          </button>

          <button className="w-full flex items-center gap-3 text-slate-300 hover:bg-slate-800 p-3 rounded-xl">
            <BookOpen size={19} />
            Programmes
          </button>

          <button className="w-full flex items-center gap-3 text-slate-300 hover:bg-slate-800 p-3 rounded-xl">
            <CalendarCheck size={19} />
            Attendance
          </button>

          <button className="w-full flex items-center gap-3 text-slate-300 hover:bg-slate-800 p-3 rounded-xl">
            <ClipboardList size={19} />
            Evaluations
          </button>

          <button className="w-full flex items-center gap-3 text-slate-300 hover:bg-slate-800 p-3 rounded-xl">
            <BarChart3 size={19} />
            Reports
          </button>

        </nav>

        <button
          onClick={() => window.location.href = "/login"}
          className="flex items-center gap-3 text-slate-300 hover:text-white p-3"
        >
          <LogOut size={19} />
          Logout
        </button>

      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">

        {/* Header */}
        <div className="flex justify-between items-center mb-10">

          <div>
            <p className="text-sm text-slate-500">
              RCSS / HOD Portal
            </p>
            <h1 className="text-3xl font-bold text-slate-900 mt-2">
              Department Overview
            </h1>
            <p className="text-slate-500 mt-2">
              Monitor training activities and student progress.
            </p>
          </div>

          <div className="bg-white rounded-xl px-5 py-3 shadow-sm">
            <p className="text-sm text-slate-500">Academic Year</p>
            <p className="font-semibold text-slate-800">2026–2027</p>
          </div>

        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200"
              >
                <div className="flex justify-between items-center">

                  <div>
                    <p className="text-sm text-slate-500">
                      {item.title}
                    </p>
                    <h2 className="text-3xl font-bold mt-3">
                      {item.value}
                    </h2>
                  </div>

                  <div className={`p-3 rounded-xl ${item.color}`}>
                    <Icon size={24} />
                  </div>

                </div>
              </div>
            );
          })}

        </div>

        {/* Programme Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">

            <h2 className="text-xl font-bold mb-6">
              Training Programmes
            </h2>

            <div className="space-y-5">

              <div>
                <div className="flex justify-between mb-2">
                  <p className="font-medium">Cybersecurity</p>
                  <p className="text-sm text-slate-500">65 Students</p>
                </div>

                <div className="w-full bg-slate-100 rounded-full h-3">
                  <div className="bg-blue-600 h-3 rounded-full w-[54%]"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <p className="font-medium">Artificial Intelligence & ML</p>
                  <p className="text-sm text-slate-500">55 Students</p>
                </div>

                <div className="w-full bg-slate-100 rounded-full h-3">
                  <div className="bg-purple-600 h-3 rounded-full w-[46%]"></div>
                </div>
              </div>

            </div>

          </div>

          {/* Activity */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">

            <h2 className="text-xl font-bold mb-6">
              Recent Activities
            </h2>

            <div className="space-y-6">

              <div className="flex gap-4 items-center">
                <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
                  <UserCheck size={20} />
                </div>
                <div>
                  <p className="font-medium">Student registrations updated</p>
                  <p className="text-sm text-slate-500">Training programme</p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="bg-green-100 text-green-600 p-3 rounded-xl">
                  <TrendingUp size={20} />
                </div>
                <div>
                  <p className="font-medium">Attendance records updated</p>
                  <p className="text-sm text-slate-500">Coordinator activity</p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="bg-purple-100 text-purple-600 p-3 rounded-xl">
                  <ClipboardList size={20} />
                </div>
                <div>
                  <p className="font-medium">Evaluation progress updated</p>
                  <p className="text-sm text-slate-500">Student assessments</p>
                </div>
              </div>

            </div>

          </div>

        </div>

        <p className="text-center text-sm text-slate-400 mt-10">
          SkillSphere · RCSS Training Management System
        </p>

      </main>

    </div>
  );
}

export default HODDashboard;
