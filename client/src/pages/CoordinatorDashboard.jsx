
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  ClipboardList,
  BookOpen,
  MessageSquare,
  LogOut,
  Bell,
  GraduationCap,
  Search,
  CheckCircle,
  Clock,
  UserCheck
} from "lucide-react";

function CoordinatorDashboard() {
  const students = [
    { id: "MCA001", name: "Aarav Thomas", course: "BCA", programme: "Cybersecurity", status: "Present" },
    { id: "MCA002", name: "Ananya Joseph", course: "BSc CS", programme: "AI / ML", status: "Present" },
    { id: "MCA003", name: "Rahul Mathew", course: "IMCA", programme: "Cybersecurity", status: "Absent" },
    { id: "MCA004", name: "Sneha George", course: "BCA", programme: "AI / ML", status: "Present" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">

      {/* Sidebar */}
      <aside className="hidden md:flex w-64 bg-slate-950 text-white flex-col">

        <div className="p-6 flex items-center gap-3 border-b border-slate-800">
          <GraduationCap size={30} className="text-blue-400" />
          <div>
            <h1 className="text-xl font-bold">SkillSphere</h1>
            <p className="text-xs text-slate-400">Coordinator Portal</p>
          </div>
        </div>

        <nav className="p-4 space-y-2 flex-1">

          <p className="text-xs text-slate-500 px-3 py-2 font-semibold">
            MANAGEMENT
          </p>

          <a href="#" className="flex gap-3 items-center p-3 rounded-lg bg-blue-600">
            <LayoutDashboard size={19} />
            Overview
          </a>

          <a href="#students" className="flex gap-3 items-center p-3 rounded-lg text-slate-300 hover:bg-slate-800">
            <Users size={19} />
            Students
          </a>

          <a href="#attendance" className="flex gap-3 items-center p-3 rounded-lg text-slate-300 hover:bg-slate-800">
            <CalendarCheck size={19} />
            Attendance
          </a>

          <a href="#evaluation" className="flex gap-3 items-center p-3 rounded-lg text-slate-300 hover:bg-slate-800">
            <ClipboardList size={19} />
            Evaluation
          </a>

          <a href="#programme" className="flex gap-3 items-center p-3 rounded-lg text-slate-300 hover:bg-slate-800">
            <BookOpen size={19} />
            Programme
          </a>

          <a href="#feedback" className="flex gap-3 items-center p-3 rounded-lg text-slate-300 hover:bg-slate-800">
            <MessageSquare size={19} />
            Feedback
          </a>

        </nav>

        <div className="p-4 border-t border-slate-800">
          <button className="flex items-center gap-3 text-slate-400 p-3">
            <LogOut size={19} />
            Logout
          </button>
        </div>

      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-5 md:p-8">

        {/* Header */}
        <header className="flex justify-between items-center mb-8">

          <div>
            <p className="text-sm text-slate-500">
              Coordinator Portal / Overview
            </p>

            <h2 className="text-2xl font-bold mt-2">
              Welcome back, Coordinator!
            </h2>

            <p className="text-slate-500 text-sm mt-1">
              Manage your training programme and students.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-3 bg-white border rounded-xl">
              <Bell size={20} />
            </button>

            <div className="w-11 h-11 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
              C
            </div>
          </div>

        </header>

        {/* Statistics */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

          <div className="bg-white p-5 rounded-xl border border-slate-200">
            <Users className="text-blue-600" size={25} />
            <p className="text-sm text-slate-500 mt-4">Total Students</p>
            <h3 className="text-3xl font-bold mt-1">120</h3>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200">
            <UserCheck className="text-green-600" size={25} />
            <p className="text-sm text-slate-500 mt-4">Present Today</p>
            <h3 className="text-3xl font-bold mt-1">105</h3>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200">
            <CalendarCheck className="text-purple-600" size={25} />
            <p className="text-sm text-slate-500 mt-4">Attendance Rate</p>
            <h3 className="text-3xl font-bold mt-1">87.5%</h3>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200">
            <Clock className="text-orange-600" size={25} />
            <p className="text-sm text-slate-500 mt-4">Pending Evaluations</p>
            <h3 className="text-3xl font-bold mt-1">15</h3>
          </div>

        </div>

        {/* Programme Information */}
        <div id="programme" className="bg-white border rounded-xl p-6 mb-6">

          <h3 className="font-bold text-lg">Assigned Programme</h3>

          <div className="mt-5 flex flex-col md:flex-row justify-between gap-4">

            <div>
              <span className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full">
                Cybersecurity
              </span>

              <h3 className="text-xl font-bold mt-3">
                Cybersecurity Training Programme
              </h3>

              <p className="text-sm text-slate-500 mt-2">
                Incoming Students | RCSS
              </p>
            </div>

            <div className="bg-slate-50 rounded-lg p-4">
              <p className="text-sm text-slate-500">Programme Status</p>
              <p className="text-green-600 font-semibold mt-2">
                ● Active
              </p>
            </div>

          </div>
        </div>

        {/* Student Management */}
        <div id="students" className="bg-white border rounded-xl p-6 mb-6">

          <div className="flex flex-wrap justify-between gap-4 mb-6">

            <div>
              <h3 className="text-lg font-bold">Student Management</h3>
              <p className="text-sm text-slate-500 mt-1">
                View students registered for your programme.
              </p>
            </div>

            <div className="flex items-center border rounded-lg px-3">
              <Search size={18} className="text-slate-400" />
              <input
                placeholder="Search students..."
                className="p-2 outline-none text-sm w-40"
              />
            </div>

          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">

              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="p-3">Student ID</th>
                  <th className="p-3">Name</th>
                  <th className="p-3">Course</th>
                  <th className="p-3">Programme</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => (
                  <tr key={student.id} className="border-b">

                    <td className="p-3 font-medium">{student.id}</td>
                    <td className="p-3">{student.name}</td>
                    <td className="p-3">{student.course}</td>
                    <td className="p-3">{student.programme}</td>

                    <td className="p-3">
                      <span className={`px-3 py-1 rounded-full text-xs ${
                        student.status === "Present"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}>
                        {student.status}
                      </span>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>

        </div>

        {/* Management Modules */}
        <div className="grid md:grid-cols-2 gap-6">

          <div id="attendance" className="bg-white border rounded-xl p-6">
            <CalendarCheck className="text-blue-600" size={28} />

            <h3 className="font-bold text-lg mt-4">
              Attendance Management
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              Record daily attendance and monitor student participation.
            </p>

            <button className="mt-5 bg-blue-600 text-white px-5 py-3 rounded-lg text-sm font-semibold">
              Manage Attendance
            </button>
          </div>

          <div id="evaluation" className="bg-white border rounded-xl p-6">
            <ClipboardList className="text-purple-600" size={28} />

            <h3 className="font-bold text-lg mt-4">
              Evaluation Management
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              Record assessment marks and monitor student performance.
            </p>

            <button className="mt-5 bg-purple-600 text-white px-5 py-3 rounded-lg text-sm font-semibold">
              Enter Evaluation
            </button>
          </div>

          <div id="feedback" className="bg-white border rounded-xl p-6 md:col-span-2">
            <MessageSquare className="text-orange-600" size={28} />

            <h3 className="font-bold text-lg mt-4">
              Student Feedback
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              Review student responses and training feedback.
            </p>

          </div>

        </div>

      </main>
    </div>
  );
}

export default CoordinatorDashboard;
