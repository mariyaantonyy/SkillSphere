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
} from "lucide-react";

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [registerNumber, setRegisterNumber] = useState("");
const [department, setDepartment] = useState("BCA");
const [programme, setProgramme] = useState("Cybersecurity");
const [showPassword, setShowPassword] = useState(false);
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");
const handleRegister = async (e) => {
  e.preventDefault();

  try {
    setLoading(true);
    setError("");

    // Step 1: Create student account
    await axios.post(
      "http://localhost:5000/api/auth/register",
      {
        name,
        email,
        password,
        registerNumber,
        department,
      }
    );

    // Step 2: Log in the newly registered student
    const loginResponse = await axios.post(
      "http://localhost:5000/api/auth/login",
      {
        email,
        password,
      }
    );

    const { token, user } = loginResponse.data;

    // Step 3: Register for the selected programme
    await axios.post(
      "http://localhost:5000/api/students/register-programme",
      { programme },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    // Step 4: Save login details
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
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 w-full max-w-lg">
        <div className="text-center mb-8">
          <GraduationCap className="text-blue-600 mx-auto" size={42} />

          <h1 className="text-2xl font-bold mt-3">
            Student Registration
          </h1>

          <p className="text-slate-500 text-sm mt-2">
            Create your SkillSphere student account
          </p>
        </div>

        {/* Registration form will go here */}
        <form onSubmit={handleRegister} className="space-y-4">

  <div>
    <label className="block text-sm font-semibold mb-2">
      Full Name
    </label>
    <input
      type="text"
      value={name}
      onChange={(e) => setName(e.target.value)}
      placeholder="Enter your full name"
      required
      className="w-full border border-slate-300 rounded-lg p-3"
    />
  </div>

  <div>
    <label className="block text-sm font-semibold mb-2">
      Email Address
    </label>
    <input
      type="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      placeholder="Enter your email"
      required
      className="w-full border border-slate-300 rounded-lg p-3"
    />
  </div>

  <div>
    <label className="block text-sm font-semibold mb-2">
      Password
    </label>
    <div className="relative">
      <input
        type={showPassword ? "text" : "password"}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Create a password"
        required
        className="w-full border border-slate-300 rounded-lg p-3 pr-12"
      />
      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="absolute right-3 top-3 text-slate-500"
      >
        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
      </button>
    </div>
  </div>

  <div>
    <label className="block text-sm font-semibold mb-2">
      Register Number
    </label>
    <input
      type="text"
      value={registerNumber}
      onChange={(e) => setRegisterNumber(e.target.value)}
      placeholder="Enter your register number"
      required
      className="w-full border border-slate-300 rounded-lg p-3"
    />
  </div>

  <div>
    <label className="block text-sm font-semibold mb-2">
      Department
    </label>
    <select
      value={department}
      onChange={(e) => setDepartment(e.target.value)}
      className="w-full border border-slate-300 rounded-lg p-3"
    >
      <option value="BCA">BCA</option>
      <option value="BSc CS">BSc Computer Science</option>
      <option value="IMCA">IMCA</option>
    </select>
  </div>

  <div>
    <label className="block text-sm font-semibold mb-2">
      Choose Training Programme
    </label>
    <select
      value={programme}
      onChange={(e) => setProgramme(e.target.value)}
      className="w-full border border-slate-300 rounded-lg p-3"
    >
      <option value="Cybersecurity">Cybersecurity</option>
      <option value="AI/ML">AI/ML</option>
    </select>
  </div>

  {error && (
    <p className="text-sm text-red-600">{error}</p>
  )}

<button
  type="submit"
  disabled={loading}
  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 rounded-lg font-semibold"
>
  {loading ? "Creating Account..." : "Create Account"}
</button>

</form>
<div className="text-center mt-6">
  <p className="text-sm text-slate-500">
    Already have an account?{" "}
    <Link
      to="/login"
      className="text-blue-600 font-semibold hover:underline"
    >
      Sign in
    </Link>
  </p>
</div>

      </div>
    </div>
  );
}

export default Register;