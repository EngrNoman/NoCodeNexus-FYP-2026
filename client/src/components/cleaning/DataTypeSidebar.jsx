import React, { useState, useEffect } from "react";
import { ChevronRight, ChevronDown } from "lucide-react";

const DataTypeSidebar = ({ selectedType, selectedOp, setSelectedOp }) => {
  const [showPopup, setShowPopup] = useState(false);
  const [visibleOps, setVisibleOps] = useState([]);
  const [expandedSections, setExpandedSections] = useState({});

  // Detailed operations per your spec
  const operationsByType = {
    int: [
      "Fill Missing Values",
      "Remove Outliers",
      "Fix Invalid Values",
      "Round Values",
      "Remove Duplicates (column-based)",
    ],
    float: [
      "Fill Missing Values",
      "Remove Outliers",
      "Fix Invalid Values",
      "Round Values",
      "Remove Duplicates (column-based)",
    ],
    string: [
      "Fill Missing Values",
      "Standardize Text",
      "Fix Invalid Categories",
      "Remove Duplicates (column-based)",
    ],
    boolean: [
      "Fill Missing Values",
      "Fix Invalid Values",
      "Remove Duplicates (column-based)",
    ],
    date: {
      "Fill Missing Dates": [
        "Forward fill",
        "Backward fill",
        "Fill with Median Date",
        "Fill with Mean Date",
        "Fill with Most Frequent Date",
        "Fill with Custom Date",
      ],
      "Fix Date Format / Invalid Dates": [
        "Convert to YYYY-MM-DD",
        "Replace with Custom Date",
        "Replace with Previous Valid Date",
        "Replace with NaT",
      ],
      "Remove Duplicates": ["Remove rows with duplicate date values"],
    },
  };

  useEffect(() => {
    if (selectedType && operationsByType[selectedType]) {
      setVisibleOps(operationsByType[selectedType]);
    } else {
      setVisibleOps([]);
    }
  }, [selectedType]);

  const handleOperationClick = (op) => {
    setSelectedOp(op);
    setShowPopup(true);
  };

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <>
      {/* Sidebar */}
      <div className="w-48 bg-lightBg text-primary border-r border-borderLight relative shadow-lg overflow-y-auto transition-all duration-500">
        {!selectedType ? (
          <div className="absolute inset-0 flex flex-col justify-center items-center opacity-40">
            <p className="text-primaryHover text-sm italic">
              Select a datatype to view operations
            </p>
          </div>
        ) : (
          <div className="p-4 animate-fadeIn">
            <h2 className="text-base font-semibold text-primary mb-3 text-center">
              {selectedType.toUpperCase()} Operations
            </h2>

            {/* Handle array types (int, float, string, boolean) */}
            {Array.isArray(visibleOps) &&
              visibleOps.map((op) => (
                <button
                  key={op}
                  onClick={() => handleOperationClick(op)}
                  className={`w-full text-left px-4 py-2 rounded-xl text-sm font-medium border border-borderLight mb-2 transition-all duration-300 
                  ${
                    selectedOp === op
                      ? "bg-accentBlue text-primary shadow-md"
                      : "bg-lightBg text-primaryHover hover:bg-accentBlue/10"
                  }`}
                >
                  {op}
                </button>
              ))}

            {/* Handle object type (date) */}
            {selectedType === "date" &&
              typeof visibleOps === "object" &&
              !Array.isArray(visibleOps) &&
              Object.entries(visibleOps).map(([section, ops]) => (
                <div key={section} className="mb-3">
                  <button
                    onClick={() => toggleSection(section)}
                    className="w-full flex justify-between items-center px-3 py-2 bg-lightBg hover:bg-accentBlue/10 text-sm font-semibold rounded-lg border border-borderLight"
                  >
                    {section}
                    {expandedSections[section] ? (
                      <ChevronDown size={16} />
                    ) : (
                      <ChevronRight size={16} />
                    )}
                  </button>

                  {expandedSections[section] &&
                    ops.map((op) => (
                      <button
                        key={op}
                        onClick={() => handleOperationClick(op)}
                        className={`w-full text-left px-3 py-1.5 mb-1 rounded-md text-sm border border-borderLight transition-all duration-300 
                            ${
                              selectedOp === op
                                ? "bg-accentBlue text-primary shadow-md"
                                : "bg-lightBg text-primaryHover hover:bg-accentBlue/10"
                            }`}
                      >
                        {op}
                      </button>
                    ))}
                </div>
              ))}
          </div>
        )}
      </div>
    </>
  );
};

export default DataTypeSidebar;
