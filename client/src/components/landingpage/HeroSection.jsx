import React from "react";
import { useNavigate } from "react-router-dom";
import HeroImg from "../../assets/images/Hero-image.jpg";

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
    src={HeroImg}
    alt="Hero"
    className="
      w-full 
      max-w-xl md:max-w-2xl   /* Wider */
      h-[420px] md:h-[480px] /* Taller */
      object-cover 
      rounded-xl
      backdrop-blur-sm       /* Soft blending effect */
    "
  />
</div>


      </div>
    </section>
  );
};

export default HeroSection;
