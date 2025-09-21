import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom"; // ✅ Link added
import { FcGoogle } from "react-icons/fc";

const Signup = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false); // ✅ Loader state
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      console.log("Response:", data);

      if (res.ok && data.token) {
        // ✅ Token save karo localStorage me
        localStorage.setItem("token", data.token);

        // ✅ Dashboard par redirect
        navigate("/dashboard");
      } else {
        alert(data.message || "Signup failed. Try again.");
      }
    } catch (err) {
      console.error("Signup failed:", err);
      alert("Server error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f9f9fb]">
      <div className="bg-darkblue text-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Create Account</h2>

        {/* Form */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-transparent border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-white placeholder-white/70"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-transparent border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-white placeholder-white/70"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-transparent border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-white placeholder-white/70"
          />
          <button
            type="submit"
            disabled={loading}
            className={`w-full font-semibold py-2 rounded-lg transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-white text-darkblue hover:bg-gray-200"
            }`}
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-4">
          <hr className="flex-1 border-gray-300" />
          <span className="px-2 text-gray-300">or</span>
          <hr className="flex-1 border-gray-300" />
        </div>

        {/* Continue with Google */}
        <button className="w-full flex items-center justify-center gap-2 bg-white text-gray-700 py-2 rounded-lg shadow hover:bg-gray-100 transition">
          <FcGoogle className="text-xl" />
          Continue with Google
        </button>

        <p className="text-center text-sm text-white/80 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-white font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
