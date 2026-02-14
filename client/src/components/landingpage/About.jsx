import React from "react";
import { useNavigate } from 'react-router-dom';
import aboutBg from "../../assets/images/about-bg.png";

const About = () => {
  const navigate = useNavigate();

  const features = [
    { icon: "🎯", text: "Zero coding required" },
    { icon: "⚡", text: "Lightning-fast workflows" },
    { icon: "🤖", text: "AI-powered automation" },
    { icon: "📊", text: "Instant visualizations" }
  ];

  return (
    <section id="aboutus" className="relative bg-gradient-to-br from-orange-50 via-white to-blue-50 text-black py-24 px-6 md:px-20 overflow-hidden">
      
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #f97316 1px, transparent 0)`,
          backgroundSize: '48px 48px',
        }}></div>
      </div>

      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0">
        <img
          src={aboutBg}
          alt="About Background"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="relative z-10 max-w-5xl mx-auto">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-full px-6 py-2 mb-8 animate-fadeInDown">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
          </span>
          <span className="text-sm font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            AI-Powered NoCode Platform
          </span>
        </div>

        {/* Main Heading with Gradient */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight animate-fadeInUp">
          <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            The Story Behind
          </span>
          <br />
          <span className="text-gray-900">NoCodeNexus</span>
        </h2>

        {/* Feature Pills */}
        <div className="flex flex-wrap gap-3 mb-8 animate-fadeInUp delay-200">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 bg-white border border-orange-100 rounded-full px-4 py-2 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300"
            >
              <span className="text-xl">{feature.icon}</span>
              <span className="text-sm font-medium text-gray-700">{feature.text}</span>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <button
          onClick={() => navigate('/dashboard')}
          className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-primary to-accent text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 mb-12 overflow-hidden animate-fadeInUp delay-300"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
          <span className="relative">Explore Platform</span>
          <svg className="relative w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>

        {/* Content Cards */}
        <div className="grid md:grid-cols-2 gap-6 animate-fadeInUp delay-400">
          
          {/* Card 1 */}
          <div className="group bg-white/80 backdrop-blur-sm border border-orange-100 rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Built for Everyone</h3>
            <p className="text-gray-600 leading-relaxed">
              <strong className="text-primary">NoCodeNexus</strong> is an AI-driven platform crafted to simplify machine learning and data science for non-coders, students, and domain experts. No programming expertise required.
            </p>
          </div>

          {/* Card 2 */}
          <div className="group bg-white/80 backdrop-blur-sm border border-blue-100 rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-br from-secondary to-blue-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed">
              Developed by software engineers and AI enthusiasts to eliminate code-based complexity. We empower users to upload datasets, preprocess data, and build models through an intuitive wizard-style interface.
            </p>
          </div>

          {/* Card 3 */}
          <div className="group bg-white/80 backdrop-blur-sm border border-orange-100 rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Why We Built This</h3>
            <p className="text-gray-600 leading-relaxed">
              Born from real-world struggles of learners and professionals who wanted to use AI but lacked programming skills. We created a guided tool that makes machine learning accessible, interactive, and useful for everyone.
            </p>
          </div>

          {/* Card 4 */}
          <div className="group bg-white/80 backdrop-blur-sm border border-blue-100 rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-secondary rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Our Core Belief</h3>
            <p className="text-gray-600 leading-relaxed">
              <strong className="text-primary">Intelligence should be inclusive.</strong> By removing the barrier of coding, we help people harness the power of AI and ML for business, research, or innovation—from data upload to model download.
            </p>
          </div>

        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center bg-gradient-to-r from-primary/5 via-accent/5 to-secondary/5 border border-primary/20 rounded-2xl p-8 animate-fadeInUp delay-500">
          <p className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Turn Your Data Into Decisions
          </p>
          <p className="text-lg text-gray-600 mb-6">
            Without writing a single line of code.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => navigate('/signup')}
              className="px-8 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              Start Free Trial
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              className="px-8 py-3 bg-white text-primary border-2 border-primary rounded-xl font-semibold hover:bg-primary hover:text-white transition-all duration-300"
            >
              View Demo
            </button>
          </div>
        </div>

      </div>

      <style jsx>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeInDown {
          animation: fadeInDown 0.6s ease-out;
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out;
        }
        
        .delay-200 {
          animation-delay: 0.2s;
          opacity: 0;
          animation-fill-mode: forwards;
        }
        
        .delay-300 {
          animation-delay: 0.3s;
          opacity: 0;
          animation-fill-mode: forwards;
        }
        
        .delay-400 {
          animation-delay: 0.4s;
          opacity: 0;
          animation-fill-mode: forwards;
        }
        
        .delay-500 {
          animation-delay: 0.5s;
          opacity: 0;
          animation-fill-mode: forwards;
        }
      `}</style>
    </section>
  );
};

export default About;