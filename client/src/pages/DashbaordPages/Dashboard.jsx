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
  BarChart4,
} from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();

  const steps = [
    {
      label: "Upload",
      desc: "Start by uploading your dataset (CSV, Excel).",
      icon: <Upload className="w-6 h-6 text-orange-600" />,
      path: "/dashboard/upload",
    },
    {
      label: "Preview",
      desc: "View a quick preview of your uploaded data.",
      icon: <ScanEye className="w-6 h-6 text-orange-600" />,
      path: "/dashboard/preview",
    },
    {
      label: "Summary",
      desc: "Check descriptive statistics of your dataset.",
      icon: <NotebookText className="w-6 h-6 text-orange-600" />,
      path: "/dashboard/summary",
    },
    {
      label: "Cleaning",
      desc: "Handle missing values, outliers, and encoding.",
      icon: <BookX className="w-6 h-6 text-orange-600" />,
      path: "/dashboard/cleaning",
    },
    {
      label: "Feature Engineering",
      desc: "Create new features to improve model performance.",
      icon: <BarChart3 className="w-6 h-6 text-orange-600" />,
      path: "/dashboard/feature-engineering",
    },
    {
      label: "PCA",
      desc: "Reduce dimensionality using Principal Component Analysis.",
      icon: <BrainCircuit className="w-6 h-6 text-orange-600" />,
      path: "/dashboard/pca",
    },
    {
      label: "Results",
      desc: "View model performance and prediction results.",
      icon: <BarChart4 className="w-6 h-6 text-orange-600" />,
      path: "/dashboard/results",
    },
  ];

  return (
    <div className="p-8 min-h-screen bg-white text-gray-900">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-900">Welcome to NoCodeNexus</h1>
        <p className="mt-2 max-w-2xl mx-auto text-gray-500">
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
            className="cursor-pointer flex flex-col items-center p-6 border border-gray-200 rounded-xl shadow-md bg-white hover:bg-orange-50 hover:text-gray-900 transition"
          >
            <div className="mb-3">{step.icon}</div>
            <h3 className="font-semibold text-lg text-gray-900">{step.label}</h3>
            <p className="text-sm text-center mt-1 text-gray-500">{step.desc}</p>
          </div>
        ))}
      </div>

      {/* Call-to-action */}
      <div className="text-center">
        <Button
          className="border border-gray-200 text-gray-900 bg-transparent hover:bg-orange-600 hover:text-white px-6 py-2 rounded-lg transition-all"
          onClick={() => navigate("/dashboard/upload")}
        >
          🚀 Get Started with Upload
        </Button>
      </div>
    </div>
  );
};

export default Dashboard;
