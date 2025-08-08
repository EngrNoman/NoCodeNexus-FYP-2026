import React from "react";
import { FcGoogle } from "react-icons/fc";

const Signup = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f9f9fb]">
      <div className="bg-darkblue text-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">Create Account</h2>

        {/* Form */}
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full px-4 py-2 bg-transparent border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-white placeholder-white/70"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-2 bg-transparent border border-white/60  rounded-lg focus:outline-none focus:ring-2 focus:ring-white placeholder-white/70"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2 bg-transparent border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-white placeholder-white/70"
          />
          <button
            type="submit"
            className="w-full bg-white text-darkblue font-semibold py-2 rounded-lg hover:bg-gray-200 transition"
          >
            Sign Up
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
          <a href="/login" className="text-white font-semibold hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default Signup;
