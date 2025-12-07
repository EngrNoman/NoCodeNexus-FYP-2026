import React, { useState, useEffect } from "react";
import { ChevronRight, ChevronDown } from "lucide-react";

const DataTypeSidebar = ({ selectedType, selectedOp, setSelectedOp }) => {
  const [expandedSections, setExpandedSections] = useState({});

  /** NEW OPERATIONS BASED ON YOUR SPECIFICATION */
  const operationsByType = {
    date: {
      date_formatting: ["select_format"],
      missing_handling: ["fill_median"],
    },

    numeric: {
      fill_missing: ["mean", "median", "mode", "custom"],
      remove_outliers: [
        "remove_rows",
        "replace_median",
        "replace_mean",
        "replace_custom",
      ],
      fix_invalid: ["neg_to_zero"],
      round: ["integer", "decimals"],
      remove_duplicates: [],
    },

    categorical: {
      fill_missing: ["mode", "custom"],
      standardize_text: ["lowercase", "trim", "replace_typos"],
      fix_invalid: ["replace_with_unknown", "remove_rows"],
      remove_duplicates: [],
    },

    boolean: {
      fill_missing: ["fill_true", "fill_false"],
      fix_invalid: ["convert_yes_no", "convert_true_false", "convert_1_0"],
      remove_duplicates: [],
    },
  };

  const visibleOps = selectedType ? operationsByType[selectedType] : {};

  const toggleSection = (op) => {
    setExpandedSections((prev) => ({
      ...prev,
      [op]: !prev[op],
    }));
  };

  return (
    <div className="w-48 bg-lightBg text-primary border-r border-borderLight shadow-lg p-3">
      {!selectedType ? (
        <p className="text-center text-primaryHover opacity-50 text-sm mt-10">
          Select a datatype to view operations
        </p>
      ) : (
        <>
          <h2 className="text-base font-semibold text-primary mb-3 text-center">
            {selectedType.toUpperCase()} Operations
          </h2>

          {Object.entries(visibleOps).map(([operation, subOps]) => (
            <div key={operation} className="mb-2">
              <button
                className={`w-full flex justify-between items-center px-3 py-2 rounded-lg border border-borderLight text-sm font-medium
                  ${
                    selectedOp === operation
                      ? "bg-accentBlue text-primary shadow"
                      : "hover:bg-accentBlue/10"
                  }`}
                onClick={() => {
                  setSelectedOp(operation);
                  toggleSection(operation);
                }}
              >
                {operation.replace(/_/g, " ")}
                {expandedSections[operation] ? (
                  <ChevronDown size={14} />
                ) : (
                  <ChevronRight size={14} />
                )}
              </button>
            </div>
          ))}
        </>
      )}
    </div>
  );
};

export default DataTypeSidebar;
