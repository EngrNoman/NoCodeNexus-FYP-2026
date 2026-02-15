import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import aboutBg from "../../assets/images/about-bg.png";
import Header from "./Header";

const About = () => {
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  const values = [
    {
      title: "Innovation First",
      description: "We continuously push boundaries to make AI more accessible and powerful for everyone.",
      gradient: "from-orange-500 to-red-500"
    },
    {
      title: "User-Centric",
      description: "Every feature is designed with our users in mind, ensuring intuitive and seamless experiences.",
      gradient: "from-amber-500 to-orange-500"
    },
    {
      title: "Transparency",
      description: "We believe in open communication and clear explanations of how our platform works.",
      gradient: "from-orange-600 to-amber-500"
    },
    {
      title: "Excellence",
      description: "We maintain the highest standards in AI model quality, security, and performance.",
      gradient: "from-red-500 to-orange-500"
    }
  ];

  const timeline = [
    {
      year: "2023",
      title: "The Vision",
      description: "NoCodeNexus was born from the idea that AI should be accessible to everyone, not just programmers."
    },
    {
      year: "2024",
      title: "Platform Launch",
      description: "We launched our beta platform with core ML capabilities and received overwhelming positive feedback."
    },
    {
      year: "2025",
      title: "Rapid Growth",
      description: "Reached 10,000+ users and 50,000+ models built. Expanded features based on community feedback."
    },
    {
      year: "Future",
      title: "Global Impact",
      description: "Our vision is to democratize AI globally, empowering millions to harness machine learning."
    }
  ];

  const team = [
    {
      role: "Engineering",
      description: "Expert developers building robust, scalable AI infrastructure",
      count: "15+"
    },
    {
      role: "Data Science",
      description: "ML researchers optimizing algorithms and model performance",
      count: "10+"
    },
    {
      role: "Product & Design",
      description: "UX experts crafting intuitive, user-friendly interfaces",
      count: "8+"
    },
    {
      role: "Support",
      description: "Dedicated team ensuring customer success and satisfaction",
      count: "12+"
    }
  ];

  return (
    <div className="bg-white">
      <Header/>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-50 via-white to-amber-50 text-black py-32 px-6 md:px-20 overflow-hidden">
        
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
        <div className="absolute top-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse-slow" style={{animationDelay: '1s'}}></div>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-full px-6 py-3 mb-8" data-aos="fade-down">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
            <span className="text-sm font-semibold text-primary tracking-wide">ABOUT NOCODENEXUS</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-8 leading-tight" data-aos="fade-up">
            <span className="text-gray-900">Democratizing AI for</span>
            <br />
            <span className="bg-gradient-to-r from-primary via-accent to-accentLight bg-clip-text text-transparent">
              Everyone, Everywhere
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed" data-aos="fade-up" data-aos-delay="100">
            We're on a mission to make machine learning accessible to everyone—no code, no complexity, just powerful AI at your fingertips.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center" data-aos="fade-up" data-aos-delay="200">
            <button
              onClick={() => navigate('/signup')}
              className="group px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <span className="flex items-center justify-center gap-2">
                Get Started Free
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </button>
            <button
              onClick={() => navigate('/contactus')}
              className="px-8 py-4 bg-white text-primary border-2 border-primary rounded-xl font-semibold hover:bg-primary hover:text-white transition-all duration-300"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 px-6 md:px-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            
            {/* Left - Content */}
            <div data-aos="fade-right">
              <div className="inline-flex items-center gap-2 px-5 py-2 bg-orange-50 border border-orange-100 rounded-full mb-6">
                <span className="text-sm font-semibold text-primary">OUR STORY</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Born from <span className="text-primary">Frustration</span>, Built with <span className="text-primary">Passion</span>
              </h2>
              
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  NoCodeNexus was founded by a team of software engineers and AI researchers who witnessed firsthand how the technical barrier of coding prevented talented individuals from leveraging the power of machine learning.
                </p>
                <p>
                  We saw business analysts with brilliant insights, students with innovative ideas, and researchers with groundbreaking hypotheses—all held back by the need to learn complex programming languages and ML frameworks.
                </p>
                <p>
                  That's when we decided to build something different. A platform where anyone could transform their data into intelligent models through an intuitive, visual interface. No PhD in computer science required.
                </p>
                <p className="font-semibold text-gray-900">
                  Today, we're proud to serve thousands of users worldwide, helping them build AI solutions that drive real business value.
                </p>
              </div>
            </div>

            {/* Right - Stats Grid */}
            <div className="grid grid-cols-2 gap-6" data-aos="fade-left">
              <div className="bg-gradient-to-br from-orange-50 to-white p-8 rounded-2xl border border-orange-100 hover:shadow-lg transition-all duration-300">
                <div className="text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                  10k+
                </div>
                <div className="text-gray-600 font-medium">Active Users</div>
              </div>
              <div className="bg-gradient-to-br from-amber-50 to-white p-8 rounded-2xl border border-amber-100 hover:shadow-lg transition-all duration-300">
                <div className="text-5xl font-bold bg-gradient-to-r from-accent to-accentLight bg-clip-text text-transparent mb-2">
                  50k+
                </div>
                <div className="text-gray-600 font-medium">Models Built</div>
              </div>
              <div className="bg-gradient-to-br from-orange-50 to-white p-8 rounded-2xl border border-orange-100 hover:shadow-lg transition-all duration-300">
                <div className="text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                  98%
                </div>
                <div className="text-gray-600 font-medium">Satisfaction Rate</div>
              </div>
              <div className="bg-gradient-to-br from-amber-50 to-white p-8 rounded-2xl border border-amber-100 hover:shadow-lg transition-all duration-300">
                <div className="text-5xl font-bold bg-gradient-to-r from-accent to-accentLight bg-clip-text text-transparent mb-2">
                  24/7
                </div>
                <div className="text-gray-600 font-medium">Support Available</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-24 px-6 md:px-20 bg-gradient-to-b from-white to-orange-50/30">
        <div className="max-w-6xl mx-auto">
          
          <div className="text-center mb-16" data-aos="fade-up">
            <div className="inline-flex items-center gap-2 px-5 py-2 bg-orange-50 border border-orange-100 rounded-full mb-6">
              <span className="text-sm font-semibold text-primary">OUR VALUES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              What Drives Us <span className="text-primary">Forward</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our core values shape everything we do, from product development to customer support.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="group relative bg-white border-2 border-gray-100 rounded-2xl p-8 hover:border-primary/30 hover:shadow-xl transition-all duration-300"
              >
                {/* Gradient Border Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${value.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`}></div>
                
                <div className="relative">
                  <div className={`inline-flex w-14 h-14 rounded-xl bg-gradient-to-br ${value.gradient} items-center justify-center text-white font-bold text-xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    {index + 1}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 px-6 md:px-20 bg-white">
        <div className="max-w-5xl mx-auto">
          
          <div className="text-center mb-16" data-aos="fade-up">
            <div className="inline-flex items-center gap-2 px-5 py-2 bg-orange-50 border border-orange-100 rounded-full mb-6">
              <span className="text-sm font-semibold text-primary">OUR JOURNEY</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              The Road to <span className="text-primary">Innovation</span>
            </h2>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-accentLight"></div>

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div
                  key={index}
                  data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}
                  className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-white shadow-lg transform -translate-x-1/2 z-10"></div>

                  {/* Content */}
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-16 pl-20 md:pl-0' : 'md:pl-16 pl-20 md:pr-0'}`}>
                    <div className="bg-white border-2 border-gray-100 rounded-2xl p-6 hover:border-primary/30 hover:shadow-lg transition-all duration-300">
                      <div className="inline-block px-4 py-1 bg-gradient-to-r from-primary to-accent text-white rounded-full text-sm font-bold mb-3">
                        {item.year}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 px-6 md:px-20 bg-gradient-to-b from-white to-orange-50/30">
        <div className="max-w-6xl mx-auto">
          
          <div className="text-center mb-16" data-aos="fade-up">
            <div className="inline-flex items-center gap-2 px-5 py-2 bg-orange-50 border border-orange-100 rounded-full mb-6">
              <span className="text-sm font-semibold text-primary">OUR TEAM</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Built by <span className="text-primary">Experts</span>, For Everyone
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our diverse team brings together expertise from AI research, software engineering, and user experience design.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <div
                key={index}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="group bg-white border-2 border-gray-100 rounded-2xl p-6 hover:border-primary/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-3">
                  {member.count}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {member.role}
                </h3>
                <p className="text-gray-600 text-sm">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 md:px-20 bg-white">
        <div className="max-w-4xl mx-auto">
          <div 
            className="bg-gradient-to-br from-primary to-accent rounded-3xl p-12 md:p-16 shadow-2xl relative overflow-hidden"
            data-aos="fade-up"
          >
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10 text-center">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                Ready to Transform Your Data?
              </h2>
              <p className="text-white/90 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
                Join thousands of users who are already building powerful AI models without writing code.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => navigate('/signup')}
                  className="group px-8 py-4 bg-white text-primary rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 inline-flex items-center justify-center gap-2"
                >
                  <span>Start Free Trial</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
                <button
                  onClick={() => navigate('/contactus')}
                  className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-primary transition-all duration-300"
                >
                  Contact Sales
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .animate-pulse-slow {
          animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </div>
  );
};

export default About;