import React, { useEffect } from "react";
import AOS from 'aos';
import 'aos/dist/aos.css';
import helpImage from "../../assets/images/helping.avif";

const HelpSection = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-cubic',
    });
  }, []);

  const features = [
    {
      icon: "🧹",
      title: "Data Cleaning",
      description: "Automatically handle missing values, duplicates & formatting.",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: "🏗️",
      title: "Model Building",
      description: "Generate ML models in minutes using guided workflows.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: "⚡",
      title: "Auto Feature Selection",
      description: "Focus on what matters most with smart feature engineering.",
      color: "from-amber-500 to-orange-500"
    },
    {
      icon: "📊",
      title: "Instant Visualization",
      description: "Drag-and-drop dashboards for insights without code.",
      color: "from-sky-500 to-blue-500"
    },
    {
      icon: "🎯",
      title: "Model Evaluation",
      description: "Get accuracy, precision, recall and confusion matrices instantly.",
      color: "from-orange-600 to-amber-500"
    },
    {
      icon: "🚀",
      title: "Export & Deploy",
      description: "Download trained models or deploy them directly via API.",
      color: "from-cyan-500 to-blue-600"
    }
  ];

  return (
    <section className="relative bg-gradient-to-b from-white via-blue-50/30 to-orange-50/30 py-24 px-4 overflow-hidden">
      
      {/* Animated Background Orbs */}
      <div className="absolute top-40 -left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-40 -right-20 w-96 h-96 bg-secondary/5 rounded-full blur-3xl animate-pulse-slow" style={{animationDelay: '1s'}}></div>

      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #f97316 1px, transparent 0)',
          backgroundSize: '48px 48px',
          height: '100%'
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16">

          {/* Text Content */}
          <div className="lg:w-1/2 space-y-8" data-aos="fade-right">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-full">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-sm font-semibold text-primary">Platform Capabilities</span>
            </div>

            {/* Heading */}
            <div>
              <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
                What can this tool{" "}
                <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                  help you with?
                </span>
              </h2>
              <div className="flex gap-2">
                <div className="h-1 w-16 bg-gradient-to-r from-primary to-accent rounded-full"></div>
                <div className="h-1 w-12 bg-gradient-to-r from-accent to-secondary rounded-full"></div>
              </div>
            </div>

            {/* Features List */}
            <div className="grid gap-5">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  data-aos="fade-up"
                  data-aos-delay={index * 50}
                  className="group relative flex gap-4 p-5 rounded-2xl bg-white/50 backdrop-blur-sm border border-gray-100 hover:border-primary/30 hover:shadow-xl transition-all duration-300 hover:-translate-x-2"
                >
                  {/* Gradient Border Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`}></div>
                  
                  {/* Icon */}
                  <div className={`relative flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-2xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                    {feature.icon}
                  </div>
                  
                  {/* Content */}
                  <div className="relative flex-1">
                    <h3 className="font-bold text-gray-900 mb-1.5 text-lg group-hover:text-primary transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  {/* Arrow Icon */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div data-aos="fade-up" data-aos-delay="300">
              <button className="group mt-4 px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-xl font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 inline-flex items-center gap-2">
                <span>Explore All Features</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
          </div>

          {/* Image */}
          <div className="lg:w-1/2 flex justify-center" data-aos="fade-left" data-aos-delay="200">
            <div className="relative group">
              
              {/* Animated Gradient Background */}
              <div className="absolute -inset-6 bg-gradient-to-r from-primary/20 via-accent/20 to-secondary/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500 animate-pulse-slow"></div>
              
              {/* Image Container */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/50 backdrop-blur-sm">
                <img
                  src={helpImage}
                  alt="People working with AI tools"
                  className="relative w-full max-w-lg rounded-2xl transform group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent group-hover:from-black/30 transition-all duration-500"></div>
              </div>

              {/* Floating Stats Badge */}
              <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-2xl p-4 border border-orange-100 animate-float-badge">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
                    <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-lg">98%</div>
                    <div className="text-xs text-gray-600">Success Rate</div>
                  </div>
                </div>
              </div>

              {/* Floating Users Badge */}
              <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-primary to-accent text-white rounded-2xl shadow-2xl p-4 animate-float-badge-delayed">
                <div className="text-center">
                  <div className="text-2xl font-bold">10k+</div>
                  <div className="text-xs opacity-90">Happy Users</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float-badge {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        @keyframes float-badge-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .animate-float-badge {
          animation: float-badge 3s ease-in-out infinite;
        }
        
        .animate-float-badge-delayed {
          animation: float-badge-delayed 3s ease-in-out infinite 1.5s;
        }
        
        .animate-pulse-slow {
          animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </section>
  );
};

export default HelpSection;