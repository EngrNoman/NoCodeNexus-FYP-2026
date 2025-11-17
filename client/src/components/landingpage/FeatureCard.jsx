import React from "react";

const FeatureCard = ({ title, description }) => {
  return (
    <div className="rounded-xl p-6 shadow-md bg-white border border-borderLight text-black transition hover:shadow-lg">
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-sm text-black/80">{description}</p>
    </div>
  );
};

export default FeatureCard;
