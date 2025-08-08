import React from "react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate(); // ✅ must be inside component

  return (
    <header className="bg-darkblue px-6 py-4 text-white">
      <div className="grid grid-cols-3 items-center">
        
        {/* Left: Logo */}
        <div className="font-bold text-2xl">Prepixus</div>

        {/* Center: Navigation */}
        <div className="flex justify-center">
          <div className="flex items-center border border-white bg-darkblue rounded-full p-1">
            <button
              onClick={() => {
                document
                  .getElementById("aboutus")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-6 py-2 rounded-full text-white transition-colors duration-300 hover:bg-white/20 hover:text-white focus:outline-none"
            >
              About Us
            </button>
            <button
              onClick={() => {
                document
                  .getElementById("contactus")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-6 py-2 rounded-full text-white transition-colors duration-300 hover:bg-white/20 hover:text-white focus:outline-none"
            >
              Contact Us
            </button>
          </div>
        </div>

        {/* Right: Auth Buttons */}
        <div className="flex justify-end gap-4">
          <button
            onClick={() => navigate("/login")}
            className="px-4 py-2 border border-white rounded hover:bg-white hover:text-darkblue transition"
          >
            Login
          </button>
          <button
            onClick={() => navigate("/signup")}
            className="px-4 py-2 bg-white text-darkblue rounded hover:bg-gray-200 transition"
          >
            Signup
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
