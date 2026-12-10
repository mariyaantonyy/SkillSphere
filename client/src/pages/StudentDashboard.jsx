import { API_BASE_URL } from "../api.js";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  LayoutDashboard,
  BookOpen,
  CalendarCheck,
  ClipboardList,
  MessageSquare,
  User,
  LogOut,
  Bell,
  Layers3,
  Clock
} from "lucide-react";

function StudentDashboard() {
  const navigate = useNavigate();

const [student, setStudent] = useState(null);
const [attendance, setAttendance] = useState(null);
const [evaluations, setEvaluations] = useState([]);
const [progress, setProgress] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
const [rating, setRating] = useState(5);
const [comments, setComments] = useState("");
const [location, setLocation] = useState("");
const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  navigate("/login");
};
const handleFeedbackSubmit = async (e) => {
  e.preventDefault();

  try {
    const token = localStorage.getItem("token");

    await axios.post(
      API_BASE_URL + "/api/students/feedback",
      {
        rating: Number(rating),
        comments,
        location,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("Feedback submitted successfully!");

    setRating(5);
    setComments("");
    setLocation("");

  } catch (error) {
    console.error("Feedback error:", error);

    alert(
      error.response?.data?.message ||
      "Unable to submit feedback."
    );
  }
};
useEffect(() => {
  const fetchStudentData = async () => {
    try {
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
  programmeRes,
  attendanceRes,
  evaluationRes,
  progressRes
] = await Promise.all([
  axios.get(API_BASE_URL + "/api/students/my-programme", config),
  axios.get(API_BASE_URL + "/api/students/my-attendance", config),
  axios.get(API_BASE_URL + "/api/students/my-evaluation", config),
  axios.get(API_BASE_URL + "/api/students/my-progress", config),
]);

      setStudent(programmeRes.data);
      setAttendance(attendanceRes.data);
      setEvaluations(evaluationRes.data.evaluations || []);
      setProgress(progressRes.data);
      console.log("Programme:", programmeRes.data);
console.log("Attendance:", attendanceRes.data);
console.log("Evaluation:", evaluationRes.data);

    } catch (err) {
      console.error("Dashboard data error:", err);

      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
      } else {
        setError("Unable to load dashboard information.");
      }
    } finally {
      setLoading(false);
    }
  };

  fetchStudentData();
}, [navigate]);
  return (
    <div className="student-dashboard app-dashboard min-h-screen bg-slate-50 flex">

      {/* Sidebar */}
      <aside className="student-sidebar w-64 bg-slate-950 text-white min-h-screen hidden md:flex flex-col">

        <div className="p-6 flex items-center gap-3 border-b border-slate-800">
          <Layers3 size={27} className="dashboard-brand-mark text-blue-400" />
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



        </nav>

        <div className="student-sidebar-logout p-4 border-t border-slate-800">
  <button onClick={handleLogout} className="flex items-center gap-3 text-slate-400 hover:text-white p-3">
    <LogOut size={19} />
    Logout
  </button>
</div>

      </aside>

      {/* Main Content */}
      <main className="student-content flex-1 p-5 md:p-8">

        {/* Header */}
        <header className="student-page-header flex justify-between items-center mb-8">

          <div>
            <p className="text-sm text-slate-500">
              Student Portal / Overview
            </p>
<h2 className="text-2xl font-bold mt-2">
  Welcome back, {student?.student || "Student"}!
</h2>

            <p className="text-slate-500 text-sm mt-1">
              Here's an overview of your training progress.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button className="flex items-center justify-center p-3 bg-white border border-slate-200 rounded-xl" aria-label="Notifications">
              <Bell size={20} />
            </button>

            <div className="w-11 h-11 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold">
              {student?.student?.charAt(0) || "S"}
            </div>
          </div>

        </header>

        <nav aria-label="Student sections" className="mb-6 flex gap-2 overflow-x-auto pb-1 md:hidden">
          <a href="#attendance" className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700">
            <CalendarCheck size={16} /> Attendance
          </a>
          <a href="#evaluation" className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700">
            <ClipboardList size={16} /> Evaluation
          </a>
          <a href="#feedback" className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700">
            <MessageSquare size={16} /> Feedback
          </a>
        </nav>
        {/* Statistics */}
        <div className="student-stats grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

          <div className="bg-white p-5 rounded-xl border border-slate-200">
            <BookOpen className="text-blue-600" size={25} />
            <p className="text-sm text-slate-500 mt-4">
              Enrolled Programme
            </p>
           <h3 className="text-xl font-bold mt-1">
  {student?.programme?.name || "Not enrolled"}
</h3>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200">
            <CalendarCheck className="text-green-600" size={25} />
            <p className="text-sm text-slate-500 mt-4">
              Attendance
            </p>
           <h3 className="text-2xl font-bold mt-1">
  {attendance?.attendancePercentage ?? 0}%
</h3>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200">
            <ClipboardList className="text-purple-600" size={25} />
            <p className="text-sm text-slate-500 mt-4">
              Evaluation Marks
            </p>
            <h3 className="text-2xl font-bold mt-1">
  {evaluations.length > 0
    ? `${evaluations[0].marksObtained}/${evaluations[0].totalMarks}`
    : "No marks yet"}
</h3>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200">
            <Clock className="text-orange-600" size={25} />
            <p className="text-sm text-slate-500 mt-4">
              Training Status
            </p>
            <h3 className="text-xl font-bold mt-1">
  {student?.programme ? "In Progress" : "Not Started"}
</h3>
          </div>

        </div>

        {/* Programme */}
        <div id="programme" className="student-programme-card bg-white border border-slate-200 rounded-xl p-6 mb-6">

          <h3 className="font-bold text-lg">
           {student?.programme?.name || "No programme selected"}
          </h3>

          <div className="mt-5 flex flex-col md:flex-row md:items-center justify-between gap-4">

           
<div>
  <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
    {student?.programme?.name || "Programme not selected"}
  </span>

  <h4 className="text-xl font-bold mt-3">
    {student?.programme?.name
      ? `${student.programme.name} Fundamentals`
      : "Training Programme"}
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
  {progress ? `${progress.progress}%` : "Loading..."}
</p>

              <div className="w-48 bg-slate-200 h-2 rounded-full mt-2">
              <div
  className="bg-blue-600 h-2 rounded-full"
  style={{ width: `${progress?.progress || 0}%` }}
/>
              </div>
            </div>

          </div>
        </div>

        {/* Attendance and Evaluation */}
        <div className="student-summary-grid grid lg:grid-cols-2 gap-6 mb-6">

          <div id="attendance" className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="font-bold text-lg">Attendance Overview</h3>

            <p className="text-slate-500 text-sm mt-2">
              Your current attendance percentage
            </p>

            <h2 className="text-4xl font-bold text-green-600 mt-5">
  {attendance?.attendancePercentage ?? 0}%
</h2>

<p className="text-sm text-slate-500 mt-2">
  {attendance?.presentClasses ?? 0} out of {attendance?.totalClasses ?? 0} sessions attended
</p>
          </div>

          <div id="evaluation" className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="font-bold text-lg">Evaluation Summary</h3>

            <p className="text-slate-500 text-sm mt-2">
              Your latest assessment performance
            </p>

            <h3 className="text-2xl font-bold mt-1">
  {evaluations.length > 0
  ? `${evaluations[0].marksObtained}/${evaluations[0].totalMarks}`
  : "No marks yet"}
</h3>

            <p className="text-sm text-slate-500 mt-2">
              Assessment score
            </p>
          </div>

        </div>

        
{/* Feedback */}
<div
  id="feedback"
  className="student-feedback-card mt-8 bg-white border border-slate-200 rounded-xl p-6"
>
  <h3 className="font-bold text-lg">
    Training Feedback
  </h3>

  <p className="text-slate-500 text-sm mt-2">
    Share your experience and help us improve future training programmes.
  </p>

  <form
    onSubmit={handleFeedbackSubmit}
    className="mt-5 space-y-4"
  >
    {/* Rating */}
    <div>
      <label className="block text-sm font-semibold mb-2">
        Rating
      </label>

      <select
        value={rating}
        onChange={(e) => setRating(Number(e.target.value))}
        className="w-full border border-slate-300 rounded-lg p-3"
      >
        <option value={5}>5 - Excellent</option>
        <option value={4}>4 - Very Good</option>
        <option value={3}>3 - Good</option>
        <option value={2}>2 - Fair</option>
        <option value={1}>1 - Poor</option>
      </select>
    </div>

    {/* Location */}
    <div>
      <label className="block text-sm font-semibold mb-2">
        Your Location
      </label>

      <input
        type="text"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        placeholder="Enter your city"
        required
        className="w-full border border-slate-300 rounded-lg p-3"
      />
    </div>

    {/* Comments */}
    <div>
      <label className="block text-sm font-semibold mb-2">
        Comments
      </label>

      <textarea
        value={comments}
        onChange={(e) => setComments(e.target.value)}
        placeholder="Share your training experience..."
        required
        rows={4}
        className="w-full border border-slate-300 rounded-lg p-3"
      />
    </div>

    {/* Submit */}
    <button
      type="submit"
      className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold"
    >
      Submit Feedback
    </button>
  </form>
</div>


      </main>
    </div>
  );
}

export default StudentDashboard;
