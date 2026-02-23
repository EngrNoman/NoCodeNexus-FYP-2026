import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';
import AudienceCard from './AudienceCard';
import studentsImg from '../../assets/images/students.png';
import dataAnalystImg from '../../assets/images/data-analysis.png';
import developersImg from '../../assets/images/developers.png';
import businessAnalystImg from '../../assets/images/business-analyst.jpg';
import enterpenure from "../../assets/images/enterpenure.jpg";
import trainers from "../../assets/images/new-teacher-trainers.jpg";

const audienceData = [
  { title: 'University Students', image: studentsImg },
  { title: 'Data Analysts', image: dataAnalystImg },
  { title: 'AI/ML Developers', image: developersImg },
  { title: 'Business Analysts', image: businessAnalystImg },
  { title: 'Entrepreneur', image: enterpenure },
  { title: 'Trainers', image: trainers },
];

const AudienceSection = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  return (
    <section className="relative py-24 bg-gradient-to-b from-white via-orange-50/30 to-blue-50/30 overflow-hidden">
      
      {/* Animated Background Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #f97316 1px, transparent 0)',
          backgroundSize: '48px 48px'
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4">

        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-full px-6 py-2 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-sm font-semibold text-primary">Built For Everyone</span>
          </div>

          {/* Main Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6">
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              NoCodeNexus
            </span>
            <span className="text-gray-900"> is For You</span>
          </h2>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            No matter your role or industry, NoCodeNexus empowers you to build powerful ML models without writing code.
          </p>

          {/* Decorative Line */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <div className="h-1 w-12 bg-gradient-to-r from-transparent to-primary rounded-full"></div>
            <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent rounded-full"></div>
            <div className="h-1 w-12 bg-gradient-to-r from-accent to-transparent rounded-full"></div>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 place-items-center">
          {audienceData.map((aud, index) => (
            <AudienceCard 
              key={index} 
              title={aud.title} 
              image={aud.image}
              index={index}
            />
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div 
          className="mt-20 text-center bg-gradient-to-br from-orange-500 to-amber-500 rounded-3xl p-12 shadow-2xl relative overflow-hidden"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of users who are already building AI models without code.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signup"
                className="group px-8 py-4 bg-white text-primary rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>Start Free Trial</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                to="/contactUs"
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-primary transition-all duration-300 flex items-center justify-center"
              >
                Help Need?
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AudienceSection;