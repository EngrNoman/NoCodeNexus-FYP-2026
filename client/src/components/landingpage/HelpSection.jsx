import React from "react";
import helpImage from "../../assets/images/helping.avif";

const HelpSection = () => {
  return (
    <section className="bg-lightBg py-16 px-4 flex justify-center">
      <div className="bg-lightBg border border-borderLight rounded-3xl shadow-[0_0_25px_rgba(0,0,0,0.1)] max-w-7xl w-full px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">

          {/* Text Content */}
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
              What can this tool help you with?
            </h2>
            <ul className="space-y-3 text-md text-primaryHover">
              <li>
                <span className="font-semibold text-primary">Data Cleaning</span> – Automatically handle missing values, duplicates & formatting.
              </li>
              <li>
                <span className="font-semibold text-primary">Model Building</span> – Generate ML models in minutes using guided workflows.
              </li>
              <li>
                <span className="font-semibold text-primary">Auto Feature Selection</span> – Focus on what matters most with smart feature engineering.
              </li>
              <li>
                <span className="font-semibold text-primary">Instant Visualization</span> – Drag-and-drop dashboards for insights without code.
              </li>
              <li>
                <span className="font-semibold text-primary">Model Evaluation</span> – Get accuracy, precision, recall and confusion matrices instantly.
              </li>
              <li>
                <span className="font-semibold text-primary">Export & Deploy</span> – Download trained models or deploy them directly via API.
              </li>
            </ul>
          </div>

          {/* Image */}
          <div className="md:w-1/2 flex justify-center">
            <img
              src={helpImage}
              alt="People working with AI tools"
              className="rounded-xl shadow-[0_0_25px_rgba(0,0,0,0.15)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HelpSection;
