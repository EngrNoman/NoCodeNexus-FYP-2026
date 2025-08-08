import React from "react";

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f9f9fb] px-4">
      {/* Blue Card */}
      <div className="bg-darkblue rounded-2xl shadow-xl w-full max-w-md p-8">
        
        {/* Title */}
        <h1 className="text-3xl font-bold text-white text-center mb-2 tracking-wide">
          Login
        </h1>
        <p className="text-white/80 text-center mb-8">
          Please enter your credentials to continue
        </p>

        {/* Form */}
        <form className="space-y-5">
          {/* Email */}
          <div>
            <input
              type="email"
              placeholder="Enter Your Email"
              className="w-full px-4 py-2 rounded-lg border border-white/60 bg-transparent placeholder-white/70 text-white focus:border-white focus:ring-2 focus:ring-white outline-none transition"
            />
          </div>

          {/* Password */}
          <div>
            <input
              type="password"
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
            className="w-full py-2 bg-white text-darkblue rounded-lg hover:bg-gray-200 transition font-medium shadow-sm hover:shadow-md"
          >
            Login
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
          <a
            href="/signup"
            className="text-white font-semibold hover:underline"
          >
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
