import React from "react";

const FeatureCard = ({ title, description, bgClass }) => {
  return (
    <div className={`rounded-xl p-6 shadow-md text-white ${bgClass}`}>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-sm">{description}</p>
    </div>
  );
};

export default FeatureCard;
