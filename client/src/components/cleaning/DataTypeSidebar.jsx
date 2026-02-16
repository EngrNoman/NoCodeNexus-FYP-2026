import React from "react";
import { ChevronRight } from "lucide-react";

const DataTypeSidebar = ({ 
  selectedType, 
  selectedOp, 
  setSelectedOp,
  selectAll // Add this prop
}) => {
  // Operations by data type
  const operationsByType = {
    date: {
      date_formatting: ["select_format"],
      missing_handling: ["fill_median"],
    },
    int: {
      fill_missing: ["mean", "median", "mode", "custom"],
      remove_outliers: ["remove_rows", "replace_median", "replace_mean", "replace_custom"],
      fix_invalid: ["neg_to_zero"],
      round: ["integer"],
      remove_duplicates: [],
    },
    float: {
      fill_missing: ["mean", "median", "mode", "custom"],
      remove_outliers: ["remove_rows", "replace_median", "replace_mean", "replace_custom"],
      fix_invalid: ["neg_to_zero"],
      round: ["decimals"],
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

  // Whole table operations
  const wholeTableOperations = [
    "drop_duplicates",
    "remove_constant_columns",
    "strip_text",
    "rename_columns",
    "data_type_conversion"
  ];

  const visibleOps = selectedType ? operationsByType[selectedType] : {};

  const labelForType = (type) => {
    if (type === "int") return "INTEGER";
    if (type === "float") return "FLOAT";
    if (type === "categorical") return "CATEGORICAL";
    if (type === "boolean") return "BOOLEAN";
    if (type === "date") return "DATE";
    return type.toUpperCase();
  };

  const formatOperationLabel = (op) => {
    return op.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase());
  };

  return (
    <div className="w-48 bg-white text-gray-900 border-r border-gray-200 shadow-lg p-3">
      {selectAll ? (
        // Whole Table Operations View
        <>
          <h2 className="text-base font-semibold text-gray-900 mb-3 text-center">
            Whole Table Operations
          </h2>

          {wholeTableOperations.map((operation) => (
            <button
              key={operation}
              className={`w-full flex justify-between items-center px-3 py-2 mb-2 rounded-lg border border-gray-200 text-sm font-medium transition
                ${
                  selectedOp === operation
                    ? "bg-orange-100 text-orange-600 shadow"
                    : "hover:bg-orange-50 text-gray-900"
                }`}
              onClick={() => setSelectedOp(operation)}
            >
              {formatOperationLabel(operation)}
              <ChevronRight size={14} className="text-gray-700" />
            </button>
          ))}
        </>
      ) : !selectedType ? (
        <p className="text-center text-gray-400 opacity-50 text-sm mt-10">
          Select a datatype to view operations
        </p>
      ) : (
        <>
          <h2 className="text-base font-semibold text-gray-900 mb-3 text-center">
            {labelForType(selectedType)} Operations
          </h2>

          {Object.keys(visibleOps).map((operation) => (
            <button
              key={operation}
              className={`w-full flex justify-between items-center px-3 py-2 mb-2 rounded-lg border border-gray-200 text-sm font-medium transition
                ${
                  selectedOp === operation
                    ? "bg-orange-100 text-orange-600 shadow"
                    : "hover:bg-orange-50 text-gray-900"
                }`}
              onClick={() => setSelectedOp(operation)}
            >
              {formatOperationLabel(operation)}
              <ChevronRight size={14} className="text-gray-700" />
            </button>
          ))}
        </>
      )}
    </div>
  );
};

export default DataTypeSidebar;