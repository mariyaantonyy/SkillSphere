
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import CoordinatorDashboard from "./pages/CoordinatorDashboard";
import HODDashboard from "./pages/HODDashboard";
import Register from "./pages/Register";

function Home() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center text-center p-6">
        <div>
          <h1 className="text-5xl font-bold">
            Welcome to SkillSphere
          </h1>

          <p className="text-slate-400 mt-4">
            Connecting Students. Empowering Skills.
          </p>
        </div>
      </div>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
  path="/student/dashboard"
  element={<StudentDashboard />}
/>
<Route
  path="/coordinator/dashboard"
  element={<CoordinatorDashboard />}
/>
<Route path="/hod/dashboard" element={<HODDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
