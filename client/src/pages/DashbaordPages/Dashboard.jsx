import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/buttonui";
import {
  Upload,
  ScanEye,
  NotebookText,
  BookX,
  BarChart3,
  BrainCircuit,
} from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();

  const steps = [
    {
      label: "Upload",
      desc: "Start by uploading your dataset (CSV, Excel).",
      icon: <Upload className="w-6 h-6" />,
      path: "/dashboard/upload",
    },
    {
      label: "Preview",
      desc: "View a quick preview of your uploaded data.",
      icon: <ScanEye className="w-6 h-6" />,
      path: "/dashboard/preview",
    },
    {
      label: "Summary",
      desc: "Check descriptive statistics of your dataset.",
      icon: <NotebookText className="w-6 h-6" />,
      path: "/dashboard/summary",
    },
    {
      label: "Cleaning",
      desc: "Handle missing values, outliers, and encoding.",
      icon: <BookX className="w-6 h-6" />,
      path: "/dashboard/missing",
    },
    {
      label: "Analysis",
      desc: "Visualize and generate reports for insights.",
      icon: <BarChart3 className="w-6 h-6" />,
      path: "/dashboard/visualization",
    },
    {
      label: "ML Models",
      desc: "Train machine learning models on cleaned data.",
      icon: <BrainCircuit className="w-6 h-6" />,
      path: "/dashboard/models",
    },
  ];

  return (
    <div className="p-8 bg-darkblue min-h-screen text-white">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold">Welcome to NoCodeNexus</h1>
        <p className="text-gray-300 mt-2 max-w-2xl mx-auto">
          A no-code data preprocessing and machine learning tool. Follow the
          step-by-step workflow to clean, analyze, and model your data without
          writing a single line of code.
        </p>
      </div>

      {/* Steps Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {steps.map((step, idx) => (
          <div
            key={idx}
            onClick={() => navigate(step.path)}
            className="cursor-pointer flex flex-col items-center p-6 border border-white/30 rounded-xl shadow-md bg-white/5 hover:bg-blue-600 hover:shadow-lg transition"
          >
            <div className="text-blue-400 mb-3">{step.icon}</div>
            <h3 className="font-semibold text-lg">{step.label}</h3>
            <p className="text-gray-300 text-sm text-center mt-1">
              {step.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Call-to-action */}
      <div className="text-center">
        <Button
          className="border border-white text-white bg-transparent hover:bg-white hover:text-darkblue px-6 py-2 rounded-lg transition-all"
          onClick={() => navigate("/dashboard/upload")}
        >
          🚀 Get Started with Upload
        </Button>
      </div>
    </div>
  );
};

export default Dashboard;
