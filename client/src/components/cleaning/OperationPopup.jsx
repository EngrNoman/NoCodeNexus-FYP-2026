import React, { useState, useEffect } from "react";
import { X } from "lucide-react";

const OperationPopup = ({ selectedOp, selectedType, onClose, onApply }) => {
  const [choice, setChoice] = useState("");
  const [customValue, setCustomValue] = useState("");

  useEffect(() => {
    // reset when popup opens for different op/type
    setChoice("");
    setCustomValue("");
  }, [selectedOp, selectedType]);

  // Helper: build UI options based on selectedOp + selectedType
  const getOptions = () => {
    // Numeric fill options
    if (selectedOp === "Fill Missing Values" && (selectedType === "int" || selectedType === "float")) {
      return ["Mean", "Median", "Mode", "Custom Value"];
    }

    // Categorical fill
    if (selectedOp === "Fill Missing Values" && selectedType === "string") {
      return ["Mode", "Custom Value"];
    }

    // Boolean fill
    if (selectedOp === "Fill Missing Values" && selectedType === "boolean") {
      return ["Fill with True", "Fill with False", "Custom Value"];
    }

    // Remove Outliers (numerical)
    if (selectedOp === "Remove Outliers") {
      return ["Remove outlier rows", "Replace outliers with median", "Replace with Mean", "Replace with Custom Value"];
    }

    // Fix Invalid Values for numeric
    if (selectedOp === "Fix Invalid Values" && (selectedType === "int" || selectedType === "float")) {
      return ["Convert negative values to 0", "Replace invalid with Median", "Custom Value"];
    }

    // Round Values
    if (selectedOp === "Round Values") {
      return ["Round to integer", "Round to N decimals"];
    }

    // Remove Duplicates (column-based)
    if (selectedOp && selectedOp.toLowerCase().includes("duplicate")) {
      return ["Remove rows where this column repeats"];
    }

    // Standardize Text (string)
    if (selectedOp === "Standardize Text") {
      return ["Lowercase", "Trim spaces", "Replace typos (manual mapping)"];
    }

    // Date-specific choices handled in sidebar for hierarchical items, but include some choices:
    if (selectedType === "date") {
      if (selectedOp.toLowerCase().includes("forward") || selectedOp.toLowerCase().includes("backward") || selectedOp.toLowerCase().includes("fill")) {
        return ["Forward Fill (use previous)", "Backward Fill (use next)", "Fill with Custom Date"];
      }
      if (selectedOp.toLowerCase().includes("format") || selectedOp.toLowerCase().includes("convert")) {
        return ["Convert to YYYY-MM-DD", "Try parse common formats", "Replace with Custom Date"];
      }
    }

    return [];
  };

  const options = getOptions();

  const handleApply = () => {
    // For now: log chosen operation details and close
    console.log("Apply operation:", { selectedOp, selectedType, choice, customValue });
    // If parent ever passes onApply, call it with details
    if (onApply) {
      onApply({ op: selectedOp, dtype: selectedType, action: choice, customValue });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex justify-center items-center z-50 backdrop-blur-sm">
      <div className="bg-lightBg p-6 rounded-2xl w-[480px] max-w-full text-primary shadow-2xl relative transition-all duration-300 animate-fadeIn border border-borderLight">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-primaryHover hover:text-primary transition"
        >
          <X size={20} />
        </button>

        <h3 className="text-lg font-semibold mb-2 border-b border-borderLight pb-2">
          {selectedOp}
        </h3>

        <p className="text-sm text-primaryHover mb-4">
          For <span className="font-semibold text-accentBlue">{selectedType || "—"}</span> type.
        </p>

        {/* Options */}
        <div className="space-y-3 mb-4">
          {options.length === 0 && (
            <p className="text-primaryHover italic">No interactive options available for this operation.</p>
          )}

          {options.map((opt) => (
            <label
              key={opt}
              className={`flex items-center gap-3 p-2 border rounded-lg cursor-pointer transition ${
                choice === opt ? "bg-accentBlue/10 border-accentBlue" : "border-borderLight"
              }`}
            >
              <input
                type="radio"
                name="operationChoice"
                value={opt}
                checked={choice === opt}
                onChange={() => setChoice(opt)}
                className="form-radio"
              />
              <span className="text-sm">{opt}</span>
            </label>
          ))}

          {/* Custom value input when user chooses custom */}
          {(choice && choice.toLowerCase().includes("custom")) && (
            <div className="mt-2">
              {selectedType === "date" || choice.toLowerCase().includes("date") ? (
                <input
                  type="date"
                  value={customValue}
                  onChange={(e) => setCustomValue(e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-borderLight text-sm"
                />
              ) : (
                <input
                  type="text"
                  placeholder="Enter custom value"
                  value={customValue}
                  onChange={(e) => setCustomValue(e.target.value)}
                  className="w-full px-3 py-2 rounded-md border border-borderLight text-sm"
                />
              )}
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-md border border-borderLight text-sm text-primaryHover hover:bg-primary/5 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleApply}
            disabled={!choice}
            className={`px-4 py-2 rounded-md text-sm font-semibold transition ${
              choice ? "bg-primary text-lightBg" : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};

export default OperationPopup;
