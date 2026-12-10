import { API_BASE_URL } from "../api.js";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  BookOpen,
  CalendarCheck,
  ClipboardList,
  BarChart3,
  LogOut,
  Layers3,
  TrendingUp,
  UserCheck,
  Clock
} from "lucide-react";

function HODDashboard() {
  const navigate = useNavigate();

const [reports, setReports] = useState([]);
const [students, setStudents] = useState([]);
const [programmes, setProgrammes] = useState([]);
const [feedback, setFeedback] = useState([]);
const [attendanceData, setAttendanceData] = useState([]);
const [evaluationData, setEvaluationData] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
useEffect(() => {
  const fetchHODData = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const [
        programmesRes,
        studentsRes,
        reportsRes,
        feedbackRes,
      ] = await Promise.all([
        axios.get(API_BASE_URL + "/api/hod/programmes", config),
        axios.get(API_BASE_URL + "/api/hod/students", config),
        axios.get(API_BASE_URL + "/api/hod/reports", config),
        axios.get(API_BASE_URL + "/api/hod/feedback", config),
      ]);

      setProgrammes(programmesRes.data.programmes || []);
      setStudents(studentsRes.data.students || []);
      setReports(reportsRes.data.reports || []);
      setFeedback(feedbackRes.data.feedback || []);

const attendanceResponses = await Promise.all(
  (programmesRes.data.programmes || []).map((programme) =>
    axios.get(
      `${API_BASE_URL}/api/hod/attendance/${encodeURIComponent(programme.name)}`,
      config
    )
  )
);

setAttendanceData(
  attendanceResponses.map((response) => response.data)
);

const evaluationResponses = await Promise.all(
  (programmesRes.data.programmes || []).map((programme) =>
    axios.get(
      `${API_BASE_URL}/api/hod/evaluations/${encodeURIComponent(programme.name)}`,
      config
    )
  )
);

setEvaluationData(
  evaluationResponses.flatMap((response) =>
    response.data.evaluations || []
  )
);



    } catch (err) {
      console.error("HOD data fetch error:", err);
      setError(
        err.response?.data?.message || "Unable to fetch HOD dashboard data."
      );
    } finally {
      setLoading(false);
    }
  };

  fetchHODData();
}, [navigate]);
 const totalStudents = students.length;
const activeProgrammes = programmes.length;

const averageAttendance = reports.length
  ? (
      reports.reduce((sum, report) => {
        const percentage = Number(report.attendancePercentage);
        return sum + (Number.isFinite(percentage) ? percentage : 0);
      }, 0) / reports.length
    ).toFixed(1)
  : "0.0";

const totalEvaluations = reports.reduce(
  (sum, report) => sum + (report.totalEvaluations || 0),
  0
);

const stats = [
  {
    title: "Total Students",
    value: loading ? "..." : totalStudents,
    icon: Users,
    color: "bg-blue-100 text-blue-600"
  },
  {
    title: "Active Programmes",
    value: loading ? "..." : activeProgrammes,
    icon: BookOpen,
    color: "bg-purple-100 text-purple-600"
  },
  {
    title: "Average Attendance",
    value: loading ? "..." : `${averageAttendance}%`,
    icon: CalendarCheck,
    color: "bg-green-100 text-green-600"
  },
  {
    title: "Evaluations Recorded",
    value: loading ? "..." : totalEvaluations,
    icon: Clock,
    color: "bg-orange-100 text-orange-600"
  }
];
  return (
    <div className="hod-dashboard app-dashboard min-h-screen bg-slate-100 flex">

      {/* Sidebar */}
      <aside className="hod-sidebar w-64 bg-slate-950 text-white flex flex-col">
        <div className="p-6 flex items-center gap-3 border-b border-slate-800">
          <Layers3 size={27} className="dashboard-brand-mark text-blue-400" />
          <div>
            <h1 className="text-xl font-bold">SkillSphere</h1>
            <p className="text-xs text-slate-400">HOD Portal</p>
          </div>
        </div>

        <nav className="p-4 space-y-2 flex-1">
          <p className="text-xs text-slate-500 px-3 py-2 font-semibold">MANAGEMENT</p>
          <a href="#" className="flex gap-3 items-center p-3 rounded-lg bg-blue-600">
            <LayoutDashboard size={19} /> Overview
          </a>
          <a href="#students" className="flex gap-3 items-center p-3 rounded-lg text-slate-300 hover:bg-slate-800">
            <Users size={19} /> Students
          </a>
          <a href="#programmes" className="flex gap-3 items-center p-3 rounded-lg text-slate-300 hover:bg-slate-800">
            <BookOpen size={19} /> Programmes
          </a>
          <a href="#attendance" className="flex gap-3 items-center p-3 rounded-lg text-slate-300 hover:bg-slate-800">
            <CalendarCheck size={19} /> Attendance
          </a>
          <a href="#evaluations" className="flex gap-3 items-center p-3 rounded-lg text-slate-300 hover:bg-slate-800">
            <ClipboardList size={19} /> Evaluations
          </a>
          <a href="#reports" className="flex gap-3 items-center p-3 rounded-lg text-slate-300 hover:bg-slate-800">
            <BarChart3 size={19} /> Reports
          </a>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("user");
              navigate("/login");
            }}
            className="dashboard-sidebar-logout-button flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.045] px-3 py-3 text-left text-slate-300 transition hover:bg-white/[0.08] hover:text-white"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>

      </aside>
      {/* Main Content */}
      <main className="hod-content flex-1 p-8">

        {/* Header */}
        <div className="hod-page-header flex justify-between items-center mb-10">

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
        {error && (
  <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-5">
    {error}
  </div>
)}
        <div className="hod-stats grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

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
        
{/* Programme Overview */}
<div id="programmes" className="hod-overview grid grid-cols-1 lg:grid-cols-2 gap-6">

  {/* Training Programmes */}
  <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">

    <h2 className="text-xl font-bold mb-6">
      Training Programmes
    </h2>

    <div className="space-y-5">

      {programmes.map((programme, index) => {
        const studentCount = students.filter(
          (student) => student.programme === programme.name
        ).length;

        const percentage = totalStudents
          ? (studentCount / totalStudents) * 100
          : 0;

        return (
          <div key={programme._id || programme.name}>
            <div className="flex justify-between mb-2">
              <p className="font-medium">{programme.name}</p>
              <p className="text-sm text-slate-500">
                {studentCount} Students
              </p>
            </div>

            <div className="w-full bg-slate-100 rounded-full h-3">
              <div
                className={`h-3 rounded-full ${
                  index === 0 ? "bg-blue-600" : "bg-purple-600"
                }`}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        );
      })}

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

{/* Student Management */}
<div id="students" className="hod-section-card bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mt-8">

  <div className="flex justify-between items-center mb-6">
    <div>
      <h2 className="text-xl font-bold">Student Management</h2>
      <p className="text-sm text-slate-500 mt-1">
        View all registered training students.
      </p>
    </div>

    <span className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg text-sm font-semibold">
      {students.length} Students
    </span>
  </div>

  <div className="overflow-x-auto">
    <table className="w-full text-left">

      <thead>
        <tr className="border-b border-slate-200 text-sm text-slate-500">
          <th className="py-4 px-3">Student Name</th>
          <th className="py-4 px-3">Register Number</th>
          <th className="py-4 px-3">Email</th>
          <th className="py-4 px-3">Programme</th>
        </tr>
      </thead>

      <tbody>
        {students.length > 0 ? (
          students.map((student) => (
            <tr
              key={student._id}
              className="border-b border-slate-100 hover:bg-slate-50"
            >
              <td className="py-4 px-3 font-medium text-slate-800">
                {student.name}
              </td>

              <td className="py-4 px-3 text-slate-600">
                {student.registerNumber || "—"}
              </td>

              <td className="py-4 px-3 text-slate-600">
                {student.email}
              </td>

              <td className="py-4 px-3">
                <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                  {student.programme}
                </span>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="4" className="text-center py-8 text-slate-500">
              {loading ? "Loading students..." : "No students registered yet."}
            </td>
          </tr>
        )}
      </tbody>

    </table>
  </div>
</div>

{/* Attendance Overview */}
<div
  id="attendance"
  className="hod-section-card bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mt-8"
>
  <h2 className="text-xl font-bold mb-2">
    Attendance Overview
  </h2>

  <p className="text-sm text-slate-500 mb-6">
    Monitor attendance across all training programmes.
  </p>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

    {attendanceData.map((item) => {
      const percentage = Number(item.attendancePercentage) || 0;

      return (
        <div
          key={item.programme}
          className="border border-slate-200 rounded-xl p-5"
        >
          <h3 className="font-bold text-lg mb-4">
            {item.programme}
          </h3>

          <div className="flex justify-between text-sm mb-2">
            <span className="text-slate-500">Attendance Rate</span>
            <span className="font-bold text-blue-600">
              {percentage.toFixed(2)}%
            </span>
          </div>

          <div className="w-full bg-slate-100 rounded-full h-3">
            <div
              className="bg-blue-600 h-3 rounded-full"
              style={{ width: `${percentage}%` }}
            />
          </div>

          <div className="grid grid-cols-3 gap-2 pt-3 text-center">
            <div className="bg-slate-50 rounded-lg p-3">
              <p className="text-xs text-slate-500">Total</p>
              <p className="font-bold text-lg">{item.totalAttendance}</p>
            </div>

            <div className="bg-green-50 rounded-lg p-3">
              <p className="text-xs text-green-700">Present</p>
              <p className="font-bold text-lg text-green-700">
                {item.presentCount}
              </p>
            </div>

            <div className="bg-red-50 rounded-lg p-3">
              <p className="text-xs text-red-700">Absent</p>
              <p className="font-bold text-lg text-red-700">
                {item.absentCount}
              </p>
            </div>
          </div>
        </div>
      );
    })}

  </div>
</div>

{/* Evaluation Management */}
<div
  id="evaluations"
  className="hod-section-card bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mt-8"
>
  <div className="flex justify-between items-center mb-6">
    <div>
      <h2 className="text-xl font-bold">Evaluation Management</h2>
      <p className="text-sm text-slate-500 mt-1">
        Monitor student assessment results across programmes.
      </p>
    </div>

    <span className="bg-purple-50 text-purple-700 px-4 py-2 rounded-lg text-sm font-semibold">
      {evaluationData.length} Evaluations
    </span>
  </div>

  <div className="overflow-x-auto">
    <table className="w-full text-left">

      <thead>
        <tr className="border-b border-slate-200 text-sm text-slate-500">
          <th className="py-4 px-3">Student</th>
          <th className="py-4 px-3">Register Number</th>
          <th className="py-4 px-3">Programme</th>
          <th className="py-4 px-3">Assessment</th>
          <th className="py-4 px-3">Marks</th>
          <th className="py-4 px-3">Percentage</th>
          <th className="py-4 px-3">Remarks</th>
        </tr>
      </thead>

      <tbody>
        {evaluationData.length > 0 ? (
          evaluationData.map((evaluation) => {
            const percentage = evaluation.totalMarks
              ? (
                  (evaluation.marksObtained / evaluation.totalMarks) * 100
                ).toFixed(1)
              : "0.0";

            return (
              <tr
                key={evaluation._id}
                className="border-b border-slate-100 hover:bg-slate-50"
              >
                <td className="py-4 px-3 font-medium">
                  {evaluation.student?.name || "Unknown"}
                </td>

                <td className="py-4 px-3 text-slate-600">
                  {evaluation.student?.registerNumber || "—"}
                </td>

                <td className="py-4 px-3 text-slate-600">
                  {students.find(
                    (student) => student._id ===
                      (evaluation.student?._id || evaluation.student)
                  )?.programme || "—"}
                </td>

                <td className="py-4 px-3 text-slate-600">
                  {evaluation.assessmentName}
                </td>

                <td className="py-4 px-3 font-semibold">
                  {evaluation.marksObtained}/{evaluation.totalMarks}
                </td>

                <td className="py-4 px-3">
                  <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                    {percentage}%
                  </span>
                </td>

                <td className="py-4 px-3 text-slate-600">
                  {evaluation.remarks || "—"}
                </td>
              </tr>
            );
          })
        ) : (
          <tr>
            <td colSpan="7" className="text-center py-8 text-slate-500">
              {loading ? "Loading evaluations..." : "No evaluations recorded yet."}
            </td>
          </tr>
        )}
      </tbody>

    </table>
  </div>
</div>

{/* HOD Reports */}
<div
  id="reports"
  className="hod-section-card bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mt-8"
>
  <h2 className="text-xl font-bold mb-2">
    Programme Reports
  </h2>

  <p className="text-sm text-slate-500 mb-6">
    Consolidated performance reports for all training programmes.
  </p>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

    {reports.map((report) => (
      <div
        key={report.programme}
        className="border border-slate-200 rounded-xl p-5"
      >
        <h3 className="font-bold text-lg mb-5">
          {report.programme}
        </h3>

        <div className="grid grid-cols-2 gap-4">

          <div className="bg-blue-50 rounded-lg p-4">
            <p className="text-xs text-slate-500">Total Students</p>
            <p className="text-2xl font-bold text-blue-700">
              {report.totalStudents}
            </p>
          </div>

          <div className="bg-purple-50 rounded-lg p-4">
            <p className="text-xs text-slate-500">Evaluations</p>
            <p className="text-2xl font-bold text-purple-700">
              {report.totalEvaluations}
            </p>
          </div>

          <div className="bg-green-50 rounded-lg p-4">
            <p className="text-xs text-slate-500">Present Records</p>
            <p className="text-2xl font-bold text-green-700">
              {report.presentCount}
            </p>
          </div>

          <div className="bg-red-50 rounded-lg p-4">
            <p className="text-xs text-slate-500">Absent Records</p>
            <p className="text-2xl font-bold text-red-700">
              {report.absentCount}
            </p>
          </div>

        </div>

        <div className="mt-5 space-y-4">

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-slate-500">Attendance Rate</span>
              <span className="font-bold">
                {Number(report.attendancePercentage).toFixed(2)}%
              </span>
            </div>

            <div className="w-full bg-slate-100 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full"
                style={{
                  width: `${Math.min(100, Number(report.attendancePercentage) || 0)}%`
                }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-slate-500">
                Average Evaluation Percentage
              </span>
              <span className="font-bold">
                {Number(report.averageEvaluationPercentage).toFixed(2)}%
              </span>
            </div>

            <div className="w-full bg-slate-100 rounded-full h-2">
              <div
                className="bg-purple-600 h-2 rounded-full"
                style={{
                  width: `${Math.min(100, Number(report.averageEvaluationPercentage) || 0)}%`
                }}
              />
            </div>
          </div>

        </div>
      </div>
    ))}

{/* Feedback Management */}
<div
  id="feedback"
  className="bg-white border border-slate-200 rounded-xl p-6 mt-8"
>
  <div className="flex items-center justify-between gap-4">
    <div>
      <h3 className="text-lg font-bold">Student Feedback</h3>
      <p className="text-sm text-slate-500 mt-1">
        Feedback submitted by students across programmes
      </p>
    </div>

    <div className="w-[150px] shrink-0 rounded-lg bg-blue-50 px-4 py-3 text-center text-blue-700">
      <p className="text-sm">Total Feedback</p>
      <p className="text-2xl font-bold">{feedback.length}</p>
    </div>
  </div>

  {feedback.length === 0 ? (
    <p className="mt-4 text-slate-500 text-sm">
      No feedback submitted yet.
    </p>
  ) : (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full text-sm text-left">
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className="p-3">Student</th>
            <th className="p-3">Programme</th>
            <th className="p-3">Rating</th>
            <th className="p-3">Comments</th>
          </tr>
        </thead>

        <tbody>
          {feedback.map((item) => (
            <tr key={item._id} className="border-t">
              <td className="p-3 font-medium">
                {item.student?.name || "—"}
              </td>
              <td className="p-3">
                {item.programme?.name || "—"}
              </td>
              <td className="p-3">
                {"⭐".repeat(Math.max(0, Math.min(5, Number(item.rating) || 0)))}
                {" "}
                {item.rating}/5
              </td>
              <td className="p-3">
                {item.comments || item.comment || "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )}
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
