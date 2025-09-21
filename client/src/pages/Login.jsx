import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      console.log("Login Response:", data);

      if (res.ok && data.token) {
        // ✅ Save token
        localStorage.setItem("token", data.token);

        // ✅ Redirect to dashboard
        navigate("/dashboard");
      } else {
        alert(data.message || "Invalid credentials");
      }
    } catch (err) {
      console.error("Login failed:", err);
      alert("Server error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f9f9fb] px-4">
      <div className="bg-darkblue rounded-2xl shadow-xl w-full max-w-md p-8">
        {/* Title */}
        <h1 className="text-3xl font-bold text-white text-center mb-2 tracking-wide">
          Login
        </h1>
        <p className="text-white/80 text-center mb-8">
          Please enter your credentials to continue
        </p>

        {/* Form */}
        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* Email */}
          <div>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="Enter Your Email"
              className="w-full px-4 py-2 rounded-lg border border-white/60 bg-transparent placeholder-white/70 text-white focus:border-white focus:ring-2 focus:ring-white outline-none transition"
            />
          </div>

          {/* Password */}
          <div>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              placeholder="Enter Your Password"
              className="w-full px-4 py-2 rounded-lg border border-white/60 bg-transparent placeholder-white/70 text-white focus:border-white focus:ring-2 focus:ring-white outline-none transition"
            />
          </div>

          {/* Remember & Forgot */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer text-white">
              <input
                type="checkbox"
                className="accent-white bg-transparent border border-white"
              />
              Remember me
            </label>
            <a href="#" className="text-white hover:underline font-medium">
              Forgot password?
            </a>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded-lg font-medium shadow-sm transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-white text-darkblue hover:bg-gray-200 hover:shadow-md"
            }`}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-8">
          <hr className="flex-1 border-white/50" />
          <span className="text-white/70 text-sm">OR</span>
          <hr className="flex-1 border-white/50" />
        </div>

        {/* Signup Redirect */}
        <p className="text-center text-sm text-white">
          Don’t have an account?{" "}
          <Link
            to="/signup"
            className="text-white font-semibold hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
