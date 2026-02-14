import React from 'react';
import { useNavigate } from 'react-router-dom';

const AudienceCard = ({ title, image, index }) => {
  const navigate = useNavigate();

  // Different gradient combinations for variety
  const gradients = [
    'from-orange-500 to-red-500',
    'from-blue-500 to-cyan-500',
    'from-orange-600 to-amber-500',
    'from-sky-500 to-blue-600',
    'from-amber-500 to-orange-600',
    'from-cyan-500 to-blue-500',
  ];

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={index * 100}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 w-full max-w-[300px]"
    >
      {/* Gradient Border Effect */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradients[index % 6]} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl`}></div>
      
      {/* Card Content */}
      <div className="relative bg-white rounded-2xl overflow-hidden">
        
        {/* Image Container with Overlay */}
        <div className="relative h-56 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          />
          
          {/* Gradient Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
          
          {/* Icon Badge */}
          <div className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg transform scale-0 group-hover:scale-100 transition-transform duration-500">
            <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="font-bold text-xl text-gray-900 mb-3 group-hover:text-primary transition-colors duration-300">
            {title}
          </h3>
          
          {/* Description based on title */}
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">
            {getDescription(title)}
          </p>

          {/* Button */}
          <button
            onClick={() => navigate('/login')}
            className="group/btn relative w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-xl font-semibold shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></span>
            <span className="relative">Start Free Trial</span>
            <svg className="relative w-4 h-4 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Bottom Accent Line */}
        <div className={`h-1 bg-gradient-to-r ${gradients[index % 6]} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}></div>
      </div>
    </div>
  );
};

// Helper function to get descriptions
const getDescription = (title) => {
  const descriptions = {
    'University Students': 'Learn ML/AI concepts without coding complexity',
    'Data Analysts': 'Transform data into insights with powerful AI tools',
    'AI/ML Developers': 'Prototype and deploy models faster than ever',
    'Business Analysts': 'Make data-driven decisions with visual workflows',
    'Entrepreneur': 'Build AI solutions without technical dependencies',
    'Trainers': 'Teach ML concepts with interactive demonstrations',
  };
  return descriptions[title] || 'Empower your work with NoCodeNexus';
};

export default AudienceCard;