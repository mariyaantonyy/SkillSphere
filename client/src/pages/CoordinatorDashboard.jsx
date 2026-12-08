import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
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
 const navigate = useNavigate();

const [students, setStudents] = useState([]);
const [selectedProgramme, setSelectedProgramme] = useState(
  JSON.parse(localStorage.getItem("user"))?.programme || ""
);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
const [selectedStudent, setSelectedStudent] = useState("");
const [attendanceStatus, setAttendanceStatus] = useState("Present");
const [attendanceLoading, setAttendanceLoading] = useState(false);
const [assessmentName, setAssessmentName] = useState("");
const [marksObtained, setMarksObtained] = useState("");
const [totalMarks, setTotalMarks] = useState("100");
const [remarks, setRemarks] = useState("");
const [evaluationLoading, setEvaluationLoading] = useState(false);
const [modules, setModules] = useState([]);
const [moduleStudent, setModuleStudent] = useState("");
const [selectedModule, setSelectedModule] = useState("");
const [moduleLoading, setModuleLoading] = useState(false);
useEffect(() => {
  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const response = await axios.get(
        `http://localhost:5000/api/coordinator/students/${encodeURIComponent(selectedProgramme)}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Coordinator students:", response.data);

      setStudents(response.data.students || []);
      setModules(response.data.modules || []);

setSelectedModule(
  response.data.modules?.[0]?.title || ""
);

    } catch (err) {
      console.error("Student fetch error:", err);
      setError(
        err.response?.data?.message || "Unable to fetch students."
      );
    } finally {
      setLoading(false);
    }
  };

  fetchStudents();
}, [selectedProgramme, navigate]);
const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  navigate("/login");
};
const handleAttendanceSubmit = async (e) => {
  e.preventDefault();

  if (!selectedStudent) {
    alert("Please select a student.");
    return;
  }

  try {
    setAttendanceLoading(true);

    const token = localStorage.getItem("token");

    await axios.post(
      "http://localhost:5000/api/coordinator/attendance",
      {
        studentId: selectedStudent,
        status: attendanceStatus,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("Attendance marked successfully!");

    setSelectedStudent("");
    setAttendanceStatus("Present");

  } catch (err) {
    alert(
      err.response?.data?.message ||
      "Unable to mark attendance."
    );
  } finally {
    setAttendanceLoading(false);
  }
};
const handleEvaluationSubmit = async (e) => {
  e.preventDefault();

  if (!selectedStudent) {
    alert("Please select a student.");
    return;
  }

  try {
    setEvaluationLoading(true);

    const token = localStorage.getItem("token");

    await axios.post(
      "http://localhost:5000/api/coordinator/evaluation",
      {
        studentId: selectedStudent,
        assessmentName,
        marksObtained: Number(marksObtained),
        totalMarks: Number(totalMarks),
        remarks,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("Evaluation submitted successfully!");

    setAssessmentName("");
    setMarksObtained("");
    setTotalMarks("100");
    setRemarks("");

  } catch (err) {
    alert(
      err.response?.data?.message ||
      "Unable to submit evaluation."
    );
  } finally {
    setEvaluationLoading(false);
  }
};
const handleModuleComplete = async (e) => {
  e.preventDefault();

  if (!moduleStudent || !selectedModule) {
    alert("Please select a student and module.");
    return;
  }

  try {
    setModuleLoading(true);

    const token = localStorage.getItem("token");

    const response = await axios.post(
      "http://localhost:5000/api/coordinator/complete-module",
      {
        studentId: moduleStudent,
        moduleTitle: selectedModule,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert(
      `Module completed successfully! Student progress: ${response.data.progress}%`
    );

    const refreshed = await axios.get(
      `http://localhost:5000/api/coordinator/students/${encodeURIComponent(selectedProgramme)}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setStudents(refreshed.data.students || []);
    setModules(refreshed.data.modules || []);

  } catch (err) {
    alert(
      err.response?.data?.message || "Unable to complete module."
    );
  } finally {
    setModuleLoading(false);
  }
};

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
         <button
  onClick={handleLogout}
  className="..."
>
  <LogOut size={18} />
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
              <div className="flex justify-between items-center mb-4">
  <h2 className="text-xl font-bold">Student Management</h2>

  
<div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg font-semibold">
  {selectedProgramme || "Loading programme..."}
</div>
</div>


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
  {loading ? (
    <tr>
      <td colSpan="5" className="p-5 text-center">
        Loading students...
      </td>
    </tr>
  ) : error ? (
    <tr>
      <td colSpan="5" className="p-5 text-center text-red-600">
        {error}
      </td>
    </tr>
  ) : students.length === 0 ? (
    <tr>
      <td colSpan="5" className="p-5 text-center text-slate-500">
        No students enrolled in this programme.
      </td>
    </tr>
  ) : (
    students.map((student) => (
      <tr key={student._id} className="border-b">
        <td className="p-3 font-medium">
          {student.registerNumber}
        </td>

        <td className="p-3">{student.name}</td>

        <td className="p-3">{student.department}</td>

        <td className="p-3">{student.programme}</td>

        <td className="p-3">
          <span className="px-3 py-1 rounded-full text-xs bg-blue-100 text-blue-700">
            Enrolled
          </span>
        </td>
      </tr>
    ))
  )}
</tbody>

            </table>
          </div>

        </div>

        {/* Management Modules */}
        <div className="grid md:grid-cols-2 gap-6">

          <div
  id="attendance"
  className="bg-white border rounded-xl p-6"
>
  <CalendarCheck className="text-blue-600" size={28} />

  <h3 className="font-bold text-lg mt-4">
    Attendance Management
  </h3>

  <p className="text-sm text-slate-500 mt-2 mb-5">
    Record daily attendance for your students.
  </p>

  <form onSubmit={handleAttendanceSubmit} className="space-y-4">

    <div>
      <label className="block text-sm font-semibold mb-2">
        Select Student
      </label>

      <select
        value={selectedStudent}
        onChange={(e) => setSelectedStudent(e.target.value)}
        required
        className="w-full border border-slate-300 rounded-lg p-3"
      >
        <option value="">Choose a student</option>

        {students.map((student) => (
          <option key={student._id} value={student._id}>
            {student.name} ({student.registerNumber})
          </option>
        ))}
      </select>
    </div>

    <div>
      <label className="block text-sm font-semibold mb-2">
        Attendance Status
      </label>

      <select
        value={attendanceStatus}
        onChange={(e) => setAttendanceStatus(e.target.value)}
        className="w-full border border-slate-300 rounded-lg p-3"
      >
        <option value="Present">Present</option>
        <option value="Absent">Absent</option>
      </select>
    </div>

    <button
      type="submit"
      disabled={attendanceLoading || students.length === 0}
      className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white px-5 py-3 rounded-lg text-sm font-semibold"
    >
      {attendanceLoading ? "Submitting..." : "Mark Attendance"}
    </button>

  </form>
</div>

<div
  id="modules"
  className="bg-white border rounded-xl p-6"
>
  <BookOpen className="text-green-600" size={28} />

  <h3 className="font-bold text-lg mt-4">
    Module Completion
  </h3>

  <p className="text-sm text-slate-500 mt-2 mb-5">
    Mark training modules as completed for your students.
  </p>

  <form onSubmit={handleModuleComplete} className="space-y-4">

    <div>
      <label className="block text-sm font-semibold mb-2">
        Select Student
      </label>

      <select
        value={moduleStudent}
        onChange={(e) => setModuleStudent(e.target.value)}
        required
        className="w-full border border-slate-300 rounded-lg p-3"
      >
        <option value="">Choose a student</option>

        {students.map((student) => (
          <option key={student._id} value={student._id}>
            {student.name} ({student.registerNumber})
          </option>
        ))}
      </select>
    </div>

    <div>
      <label className="block text-sm font-semibold mb-2">
        Select Training Module
      </label>

      <select
        value={selectedModule}
        onChange={(e) => setSelectedModule(e.target.value)}
        required
        className="w-full border border-slate-300 rounded-lg p-3"
      >
        <option value="">Choose a module</option>

        {modules.map((module) => (
          <option key={module._id || module.title} value={module.title}>
            {module.title}
          </option>
        ))}
      </select>
    </div>

    <button
      type="submit"
      disabled={moduleLoading || students.length === 0 || modules.length === 0}
      className="bg-green-600 hover:bg-green-700 disabled:bg-slate-400 text-white px-5 py-3 rounded-lg text-sm font-semibold"
    >
      {moduleLoading ? "Updating..." : "Mark Module as Completed"}
    </button>

  </form>
</div>


        <div
  id="evaluation"
  className="bg-white border rounded-xl p-6"
>
  <ClipboardList className="text-purple-600" size={28} />

  <h3 className="font-bold text-lg mt-4">
    Evaluation Management
  </h3>

  <p className="text-sm text-slate-500 mt-2 mb-5">
    Record assessment marks and monitor student performance.
  </p>

  <form onSubmit={handleEvaluationSubmit} className="space-y-4">

    <div>
      <label className="block text-sm font-semibold mb-2">
        Select Student
      </label>

      <select
        value={selectedStudent}
        onChange={(e) => setSelectedStudent(e.target.value)}
        required
        className="w-full border border-slate-300 rounded-lg p-3"
      >
        <option value="">Choose a student</option>

        {students.map((student) => (
          <option key={student._id} value={student._id}>
            {student.name} ({student.registerNumber})
          </option>
        ))}
      </select>
    </div>

    <div>
      <label className="block text-sm font-semibold mb-2">
        Assessment Name
      </label>

      <input
        type="text"
        value={assessmentName}
        onChange={(e) => setAssessmentName(e.target.value)}
        placeholder="e.g. Technical Assessment 2"
        required
        className="w-full border border-slate-300 rounded-lg p-3"
      />
    </div>

    <div className="grid grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-semibold mb-2">
          Marks Obtained
        </label>

        <input
          type="number"
          min="0"
          value={marksObtained}
          onChange={(e) => setMarksObtained(e.target.value)}
          required
          className="w-full border border-slate-300 rounded-lg p-3"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2">
          Total Marks
        </label>

        <input
          type="number"
          min="1"
          value={totalMarks}
          onChange={(e) => setTotalMarks(e.target.value)}
          required
          className="w-full border border-slate-300 rounded-lg p-3"
        />
      </div>
    </div>

    <div>
      <label className="block text-sm font-semibold mb-2">
        Remarks
      </label>

      <textarea
        value={remarks}
        onChange={(e) => setRemarks(e.target.value)}
        placeholder="Enter student performance remarks..."
        rows={3}
        className="w-full border border-slate-300 rounded-lg p-3"
      />
    </div>

    <button
      type="submit"
      disabled={evaluationLoading || students.length === 0}
      className="bg-purple-600 hover:bg-purple-700 disabled:bg-slate-400 text-white px-5 py-3 rounded-lg text-sm font-semibold"
    >
      {evaluationLoading ? "Submitting..." : "Submit Evaluation"}
    </button>

  </form>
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
