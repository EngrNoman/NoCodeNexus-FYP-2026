import React from "react";
import {useNavigate } from "react-router-dom";
import { Button } from "../../components/buttonui";
const Summary = () => {
  const navigate = useNavigate();
  // Dummy data (hardcoded for now)
  const stats = {
    count: 1245,
    meanQuantity: 8.7,
    medianQuantity: 6.0,
    minQuantity: 1,
    maxQuantity: 50,
    stdDevQuantity: 7.2,
    meanRevenue: "$1,842.35",
    totalRevenue: "$2.29M",
    uniqueCategories: 5,
  };

  const summaryItems = [
    { label: "Count (Quantity)", value: stats.count },
    { label: "Mean (Quantity)", value: stats.meanQuantity },
    { label: "Median (Quantity)", value: stats.medianQuantity },
    { label: "Min (Quantity)", value: stats.minQuantity },
    { label: "Max (Quantity)", value: stats.maxQuantity },
    { label: "Std Dev (Quantity)", value: stats.stdDevQuantity },
    { label: "Mean (Revenue)", value: stats.meanRevenue },
    { label: "Total Revenue", value: stats.totalRevenue },
    { label: "Unique Categories", value: stats.uniqueCategories },
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Data Summary Statistics</h2>

      {/* Grid of summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {summaryItems.map((item, idx) => (
          <div
            key={idx}
            className="border rounded-lg shadow-sm p-4 bg-gray-900 hover:shadow-md transition"
          >
            <p className="text-gray-500 text-sm">{item.label}</p>
            <p className="text-lg font-semibold">{item.value}</p>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="mt-6 text-gray-600 text-sm flex items-center gap-4">
        <span className="flex items-center gap-1">
          <span className="inline-block w-3 h-3 bg-green-500 rounded-full"></span>
          Complete
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block w-3 h-3 bg-yellow-500 rounded-full"></span>
          Missing
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block w-3 h-3 bg-red-500 rounded-full"></span>
          Outliers
        </span>
      </div>

      {/* Back button */}
      <Button
            className="border mt-3 border-white text-white bg-transparent 
                       hover:bg-white hover:text-darkblue px-4 py-2 rounded-lg transition-all"
            onClick={() => navigate("/dashboard/dashboard/upload")}
          >
            Back to Upload
          </Button>
    </div>
  );
};

export default Summary;
