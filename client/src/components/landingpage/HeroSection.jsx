import React from "react";
import { useNavigate } from "react-router-dom";
import heroImg from "../../assets/images/hero-image.png.png";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-lightBg text-black py-16 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">

        {/* Left Column - Text */}
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="text-4xl text-primary md:text-5xl font-extrabold mb-6">
            Meet the first ever <br /> Prepixus
          </h1>

          <p className="mb-4 text-lg text-[#222]">
            Where no-code meets smart data transformation.
          </p>

          <button 
            onClick={() => navigate('/dashboard')}
            className="bg-primary text-white px-6 py-3 rounded-md font-semibold mt-4 hover:bg-primaryHover transition"
          >
            Get Started
          </button>
        </div>

        {/* Right Column - Image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={heroImg}
            alt="Hero"
            className="w-full max-w-sm md:max-w-md rounded-lg shadow-md bg-white"
          />
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
