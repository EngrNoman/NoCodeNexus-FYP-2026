import React from 'react';
import { useNavigate } from 'react-router-dom';

const AudienceCard = ({ title, image }) => {
  const navigate = useNavigate();

  return (
    <div
      data-aos="fade-up"
      className="bg-white border border-borderLight shadow-md rounded-xl p-4 w-[260px] text-center transition hover:shadow-xl"
    >
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover rounded-lg mb-4"
      />
      <h3 className="font-medium text-primary text-lg">{title}</h3>
      <button
        onClick={() => navigate('/dashboard')}
        className="mt-4 inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-primary hover:bg-primaryHover rounded-md transition"
      >
        Start Free Trial →
      </button>
    </div>
  );
};

export default AudienceCard;
