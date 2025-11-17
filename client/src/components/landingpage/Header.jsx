import React from "react";
import { useNavigate } from "react-router-dom";
import logolight from "../../assets/images/unnamed.png.PNG";

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="bg-lightBg px-6 py-4 text-black shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Left: Logo + Name */}
        <div className="flex items-center gap-3">
          <img src={logolight} alt="logo" className="w-10 h-10" />
          <span className="font-bold text-2xl text-primary">Prepixus</span>
        </div>

        {/* Center: Navigation */}
        <nav className="flex items-center border border-borderLight bg-white rounded-full p-1 shadow-sm">
          <button
            onClick={() => {
              document.getElementById("aboutus")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-6 py-2 rounded-full text-black transition-colors duration-300 hover:bg-primary hover:text-white"
          >
            About Us
          </button>
          <button
            onClick={() => {
              document.getElementById("contactus")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-6 py-2 rounded-full text-black transition-colors duration-300 hover:bg-primary hover:text-white"
          >
            Contact Us
          </button>
        </nav>

        {/* Right: Auth Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/login")}
            className="px-4 py-2 border border-borderLight rounded-md hover:bg-primary hover:text-white transition"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/signup")}
            className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primaryHover transition"
          >
            Signup
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
