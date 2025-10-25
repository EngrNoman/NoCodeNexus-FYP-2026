import React from "react";
import { useNavigate } from 'react-router-dom';
import aboutBg from "../../assets/images/about-bg.png";

const About = () => {
  const navigate = useNavigate(); // ✅ Added this line

  return (
    <section id="aboutus" className="relative bg-darkblue text-white py-16 px-6 md:px-20">
      <div className="absolute inset-0">
        <img
          src={aboutBg}
          alt="About Background"
          className="w-full h-full object-cover opacity-30"
        />
      </div>
      <div className="relative z-10 max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          The Story Behind the Tool | AI Powered NoCodeNexus
        </h2>
        
        <button 
          onClick={() => navigate('/dashboard')} // ✅ Now it will work
          className="bg-white text-darkblue px-5 py-2 rounded-full font-semibold mb-6 hover:bg-gray-100 transition"
        >
          Explore →
        </button>

        <p className="mb-4">
          <strong>NoCodeNexus</strong> is an AI-driven platform crafted to simplify machine
          learning and data science for non-coders, students, and domain experts.
        </p>
        <p className="mb-4">
          Developed by a team of software engineers and AI enthusiasts, NoCodeNexus eliminates
          the complexity of code-based workflows. It empowers users to upload datasets, perform
          preprocessing, and build models through a smooth, wizard-style interface.
        </p>
        <p className="mb-4">
          The motivation behind NoCodeNexus came from real-world struggles faced by learners and
          professionals who wanted to use AI but lacked programming expertise. We saw the need
          for a guided tool that makes machine learning accessible, interactive, and useful for
          everyone.
        </p>
        <p className="mb-4">
          At its heart, NoCodeNexus believes that <strong>intelligence should be inclusive</strong>.
          By removing the barrier of coding, it helps people harness the power of AI and ML for
          business, research, or innovation.
        </p>
        <p className="mb-4">
          From data upload to model download, every step in NoCodeNexus is designed with clarity
          and efficiency. Whether you're preparing reports, testing hypotheses, or analyzing
          trends, the tool ensures a fast and confident experience.
        </p>
        <p className="mb-4">
          The ultimate goal? <strong>To turn your data into decisions—without writing a single line
          of code.</strong>
        </p>
      </div>
    </section>
  );
};

export default About;
