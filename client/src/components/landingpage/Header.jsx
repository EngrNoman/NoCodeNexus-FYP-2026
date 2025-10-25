import React from "react";
import { useNavigate } from "react-router-dom";
import logolight from "../../assets/images/unnamed.png.PNG";

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="bg-darkblue px-6 py-4 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Left: Logo + Name */}
        <div className="flex items-center gap-3">
          <img src={logolight} alt="logo" className="w-10 h-10" />
          <span className="font-bold text-2xl">Prepixus</span>
        </div>

        {/* Center: Navigation */}
        <nav className="flex items-center border border-white bg-darkblue rounded-full p-1">
          <button
            onClick={() => {
              document.getElementById("aboutus")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-6 py-2 rounded-full text-white transition-colors duration-300 hover:bg-white/20"
          >
            About Us
          </button>
          <button
            onClick={() => {
              document.getElementById("contactus")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-6 py-2 rounded-full text-white transition-colors duration-300 hover:bg-white/20"
          >
            Contact Us
          </button>
        </nav>

        {/* Right: Auth Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/login")}
            className="px-4 py-2 border border-white rounded-md hover:bg-white hover:text-darkblue transition"
          >
            Login
          </button>
          <button
            onClick={() => navigate("/signup")}
            className="px-4 py-2 bg-white text-darkblue rounded-md hover:bg-gray-200 transition"
          >
            Signup
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
