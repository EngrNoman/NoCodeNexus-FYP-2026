import React from "react";
import { useNavigate } from "react-router-dom";
import logolight from "../../assets/images/NewLogo.JPG";

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-borderLight px-6 py-4 text-black sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Left: Logo + Name */}
        <div className="flex items-center gap-3">
          <img 
            src={logolight} 
            alt="logo" 
            className="w-12 h-12 rounded-full ring-2 ring-primary/20 shadow-sm" 
          />
          <span className="text-xl font-bold text-primary hidden sm:block">NoCodeNexus</span>
        </div>

        {/* Center: Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-gray-50/50 rounded-full p-1.5 border border-borderLight">
          <button
            onClick={() => {
              navigate("/");
            }}
            className="px-5 py-2 rounded-full text-sm font-medium text-gray-700 transition-all duration-200 hover:bg-primary hover:text-white hover:shadow-sm"
          >
            Home
          </button>
          <button
            onClick={() => {
              navigate("/about");
            }}
            className="px-5 py-2 rounded-full text-sm font-medium text-gray-700 transition-all duration-200 hover:bg-primary hover:text-white hover:shadow-sm"
          >
            About
          </button>
          <button
            onClick={() => {
              navigate("/fqa");
            }}
            className="px-5 py-2 rounded-full text-sm font-medium text-gray-700 transition-all duration-200 hover:bg-primary hover:text-white hover:shadow-sm"
          >
            FQA
          </button>
          <button
            onClick={() => {
              navigate("/contactUs");
            }}
            className="px-5 py-2 rounded-full text-sm font-medium text-gray-700 transition-all duration-200 hover:bg-primary hover:text-white hover:shadow-sm"
          >
            Contact
          </button>
        </nav>

        {/* Right: Auth Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/login")}
            className="px-5 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100 transition-all duration-200"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/signup")}
            className="px-5 py-2 bg-gradient-to-r from-primary to-primaryHover text-white text-sm font-medium rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-200"
          >
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;