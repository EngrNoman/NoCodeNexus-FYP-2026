import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom"; 
import { FcGoogle } from "react-icons/fc";

const Signup = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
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

      if (res.ok && data.token) {
        localStorage.setItem("token", data.token);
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
    <div className="flex items-center justify-center min-h-screen bg-lightBg px-4">
      <div className="bg-lightBg text-primary rounded-2xl shadow-lg p-8 w-full max-w-md border border-borderLight">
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
            className="w-full px-4 py-2 bg-lightBg border border-borderLight rounded-lg placeholder-primaryHover text-primary focus:outline-none focus:ring-2 focus:ring-accentBlue focus:border-accentBlue transition"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-lightBg border border-borderLight rounded-lg placeholder-primaryHover text-primary focus:outline-none focus:ring-2 focus:ring-accentBlue focus:border-accentBlue transition"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-lightBg border border-borderLight rounded-lg placeholder-primaryHover text-primary focus:outline-none focus:ring-2 focus:ring-accentBlue focus:border-accentBlue transition"
          />
          <button
            type="submit"
            disabled={loading}
            className={`w-full font-semibold bg-primary py-2 rounded-lg transition ${
              loading
                ? "bg-gray-300 cursor-not-allowed text-primaryHover"
                : "bg-accentBlue text-lightBg hover:bg-primaryHover hover:shadow-md"
            }`}
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-4">
          <hr className="flex-1 border-borderLight" />
          <span className="px-2 text-primaryHover text-sm">or</span>
          <hr className="flex-1 border-borderLight" />
        </div>

        {/* Continue with Google */}
        <button className="w-full flex items-center justify-center gap-2 bg-lightBg text-primary border border-borderLight py-2 rounded-lg shadow hover:bg-gray-100 transition">
          <FcGoogle className="text-xl" />
          Continue with Google
        </button>

        <p className="text-center text-sm text-primaryHover mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-accentBlue font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
