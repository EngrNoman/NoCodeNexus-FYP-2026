import React from "react";
import { useNavigate } from "react-router-dom";  // ✅ Import this!
import heroImg from "../../assets/images/hero-image.png.png";

const HeroSection = () => {
  const navigate = useNavigate(); // ✅ Hook to enable navigation

  return (
    <section className="bg-darkblue text-white py-16 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">

        {/* Left Column - Text */}
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
            Meet the first ever <br /> Prepixus 
          </h1>
          <p className="mb-4 text-lg">
            Where no-code meets smart data transformation.
          </p>

          <button 
            onClick={() => navigate('/dashboard')}
            className="bg-white text-darkblue px-6 py-2 rounded font-semibold mt-4"
          >
            Get Started
          </button>
        </div>

        {/* Right Column - Image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={heroImg}
            alt="Hero"
            className="w-full max-w-sm md:max-w-md rounded-lg"
          />
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
