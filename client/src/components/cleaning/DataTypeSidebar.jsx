import React, { useState, useEffect } from "react";
import { X, ChevronRight, ChevronDown } from "lucide-react";

const DataTypeSidebar = ({ selectedType, selectedOp, setSelectedOp }) => {
  const [showPopup, setShowPopup] = useState(false);
  const [visibleOps, setVisibleOps] = useState([]);
  const [expandedSections, setExpandedSections] = useState({});

  // Default operations for all data types
  const operationsByType = {
    string: ["Remove Extra Spaces", "Convert Case", "Replace Missing", "Fix Typos"],
    int: ["Handle Missing Values", "Remove Outliers", "Normalize Data", "Round Values"],
    float: ["Handle Missing Values", "Remove Outliers", "Normalize Data", "Round Values"],
    boolean: ["Convert to Boolean", "Fix Inconsistencies", "Handle Missing"],
    date: {
      "Date Formatting": {
        "Select Date Format": [
          "YYYY-MM-DD (ISO Standard)",
          "DD-MM-YYYY",
          "MM-DD-YYYY",
          "DD/MM/YYYY",
          "MM/DD/YYYY",
          "YYYY/MM/DD",
          "Month DD, YYYY (e.g., October 04, 2025)",
        ],
      },
      "Missing Date Handling": {
        "Fill Missing Dates": [
          "Forward Fill (use previous date)",
          "Backward Fill (use next date)",
          "Fill with Median Date",
          "Fill with Mean Date",
          "Fill with Most Frequent Date",
          "Fill with Custom Date [Manual Input]",
        ],
      },
      "Invalid Date Fixing": {
        "Replace Invalid Dates": [
          "Replace with NaT",
          "Replace with Custom Date",
          "Replace with Previous Valid Date",
        ],
      },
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

            {/* For all non-date types */}
            {selectedType !== "date" &&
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

            {/* For date type — hierarchical tree */}
            {selectedType === "date" &&
              Object.entries(visibleOps).map(([section, subOps]) => (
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
                    Object.entries(subOps).map(([subSection, ops]) => (
                      <div key={subSection} className="ml-4 mt-2">
                        <p className="text-primaryHover text-xs font-semibold mb-1">
                          {subSection}
                        </p>
                        {ops.map((op) => (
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
              ))}
          </div>
        )}
      </div>

      {/* Popup */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/30 flex justify-center items-center z-50 backdrop-blur-sm">
          <div className="bg-lightBg p-6 rounded-2xl w-[420px] text-primary shadow-2xl relative transition-all duration-300 animate-fadeIn">
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-3 right-3 text-primaryHover hover:text-primary transition"
            >
              <X size={20} />
            </button>
            <h3 className="text-lg font-semibold mb-4 border-b border-borderLight pb-2">
              {selectedOp}
            </h3>
            <p className="text-sm text-primaryHover mb-4">
              Perform operation for{" "}
              <span className="font-semibold text-accentBlue">{selectedType}</span> type.
            </p>
            <div className="bg-lightBg border border-borderLight p-4 rounded-lg text-center">
              <p className="text-primaryHover italic">
                Operation interface will appear here...
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DataTypeSidebar;
