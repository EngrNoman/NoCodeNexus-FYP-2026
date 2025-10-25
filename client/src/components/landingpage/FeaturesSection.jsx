import React from "react";
import FeatureCard from "./FeatureCard";

const features = [
  {
    title: "No-Code AI Modeling",
    description:
      "NoCodeNexus allows users to create, train, and deploy machine learning models without writing a single line of code. Whether you're a business analyst, educator, or student, our visual interface removes the complexity of traditional programming. Just select your dataset, choose a model, and let the system handle the training pipeline — giving you accurate and actionable results with minimal effort.",
    bgClass: "bg-gradient-to-br from-[#0c1832] via-[#1e2a44] to-[#14213d]",
  },
  {
    title: "Smart Data Preprocessing",
    description:
      "Preparing data for machine learning has never been easier. NoCodeNexus offers an intelligent preprocessing pipeline that detects and resolves missing values, encodes categorical features, scales numerical data, and applies dimensionality reduction techniques like PCA. This ensures your models are trained on clean, optimized datasets — improving both performance and reliability.",
    bgClass: "bg-gradient-to-br from-[#0c1832] via-[#1a2238] to-[#1e2a44]",
  },
  {
    title: "Step-by-Step Guided Workflow",
    description:
      "Our platform is designed with simplicity in mind. Through a clean, step-by-step wizard, users are guided through the entire ML lifecycle: from uploading datasets and preprocessing to model selection, training, evaluation, and downloading results. Each stage provides helpful prompts and insights, making advanced AI workflows accessible to everyone — even with zero technical background.",
    bgClass: "bg-gradient-to-br from-[#0f1e34] via-[#1e2a44] to-[#0c1832]",
  },
];

const FeaturesSection = () => {
  return (
    <section className="flex justify-center px-4 py-20 bg-white">
      {/* Outer Parent Box with Purple Shadow */}
     <div className="bg-white border border-gray-200 rounded-3xl shadow-[0_0_35px_rgba(0,36,94,0.3)] max-w-6xl w-full px-8 py-12">

        {/* Section Title */}
        <div className="text-center mb-12">
          <button className="px-6 py-2 rounded-full text-darkblue font-semibold border border-darkblue bg-white shadow-sm">
            Why You Choose Us ?
          </button>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <FeatureCard
              key={idx}
              title={feature.title}
              description={feature.description}
              bgClass={feature.bgClass}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
