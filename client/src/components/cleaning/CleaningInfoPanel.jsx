import React from "react";
import { labelForType } from "./hooks/useCleaningState";

const CleaningInfoPanel = ({
  selectedType,
  selectedOp,
  selectedColumn,
  dtypeApplied,
  onApplyDtype,
}) => {
  const hasContent = selectedType || selectedColumn || selectedOp;
  if (!hasContent) return null;

  return (
    <div
      className={`p-4 border rounded-md mb-5 shadow-sm
        ${dtypeApplied
          ? "opacity-50 cursor-not-allowed bg-gray-100 border-gray-300"
          : "bg-white border-gray-200"
        }`}
    >
      {selectedColumn && (
        <p className="text-sm text-gray-600">
          Selected Column:{" "}
          <span className="font-medium text-gray-900">{selectedColumn}</span>
        </p>
      )}

      {selectedType && (
        <p className="text-sm text-gray-600">
          Data Type:{" "}
          <span className="font-medium text-gray-900">{labelForType(selectedType)}</span>
        </p>
      )}

      {selectedOp && (
        <p className="text-sm text-gray-600">
          Operation:{" "}
          <span className="font-medium text-gray-900">
            {selectedOp.replace(/_/g, " ")}
          </span>
        </p>
      )}

      {selectedType && (
        <button
          onClick={onApplyDtype}
          disabled={dtypeApplied}
          className={`mt-3 px-4 py-2 border rounded-md text-sm font-semibold transition
            ${dtypeApplied
              ? "bg-gray-200 text-gray-400 border-gray-300 cursor-not-allowed"
              : "border-gray-200 bg-transparent text-gray-900 hover:bg-orange-50 hover:text-orange-600"
            }`}
        >
          Apply Data Type
        </button>
      )}
    </div>
  );
};

export default CleaningInfoPanel;