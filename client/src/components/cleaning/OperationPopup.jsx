import React, { useState, useEffect } from "react";
import { X } from "lucide-react";

const OperationPopup = ({ selectedOp, selectedType, subOps, onClose, onApply }) => {
  const [choice, setChoice] = useState("");
  const [extraValue, setExtraValue] = useState("");

  useEffect(() => {
    setChoice("");
    setExtraValue("");
  }, [selectedOp]);

  const needsInput = (subop) => {
    return (
      subop === "custom" ||
      subop === "fill_custom" ||
      subop === "replace_custom" ||
      subop === "decimals" ||
      subop === "replace_with_unknown" ||
      subop === "replace_typos"
    );
  };

  const placeholderMap = {
    custom: "Enter custom value",
    fill_custom: "Enter custom date (YYYY-MM-DD)",
    replace_custom: "Enter custom value",
    decimals: "Enter number of decimals (e.g., 2)",
    replace_with_unknown: "Enter valid values (comma-separated)",
    replace_typos: 'Enter typo map JSON (e.g., {"teh": "the", "recieve": "receive"})',
  };

  const getDisplayLabel = (subop) => {
    // Special handling for date formats
    if (selectedOp === "date_formatting") {
      return subop; // Return as-is for date formats
    }
    
    // Convert snake_case to Title Case
    return subop
      .split("_")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const handleApply = () => {
    // Validation
    if (needsInput(choice) && !extraValue.trim()) {
      alert("Please enter a value");
      return;
    }

    onApply({
      datatype: selectedType,
      operation: selectedOp,
      sub_operation: choice,
      extra_value: extraValue || null,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-lightBg p-6 rounded-xl shadow-xl w-[480px] max-h-[80vh] overflow-y-auto border border-borderLight relative">
        <button onClick={onClose} className="absolute right-3 top-3 hover:bg-gray-100 rounded p-1">
          <X size={20} />
        </button>

        <h2 className="text-lg font-semibold mb-3 capitalize">
          {selectedOp.replace(/_/g, " ")}
        </h2>

        <p className="text-sm text-primaryHover mb-4">
          For datatype:{" "}
          <span className="font-semibold text-accentBlue capitalize">{selectedType}</span>
        </p>

        {subOps.length === 0 ? (
          <div className="text-sm text-primaryHover italic mb-4">
            No additional options required for this operation
          </div>
        ) : (
          <div className="space-y-2 mb-4">
            {subOps.map((sub) => (
              <label
                key={sub}
                className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition ${
                  choice === sub 
                    ? "bg-accentBlue/10 border-accentBlue" 
                    : "border-borderLight hover:border-accentBlue/50"
                }`}
              >
                <input
                  type="radio"
                  name="subop"
                  value={sub}
                  checked={choice === sub}
                  onChange={() => setChoice(sub)}
                  className="w-4 h-4 text-accentBlue"
                />
                <span className="text-sm flex-1">{getDisplayLabel(sub)}</span>
              </label>
            ))}
          </div>
        )}

        {choice && needsInput(choice) && (
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2 text-primaryHover">
              Input Value
            </label>
            <input
              className="w-full p-3 border rounded-lg border-borderLight focus:border-accentBlue focus:outline-none text-sm"
              placeholder={placeholderMap[choice]}
              value={extraValue}
              onChange={(e) => setExtraValue(e.target.value)}
            />
            {choice === "replace_typos" && (
              <p className="text-xs text-primaryHover mt-1">
                Example: {`{"teh": "the", "recieve": "receive"}`}
              </p>
            )}
          </div>
        )}

        <div className="flex justify-end gap-2 pt-4 border-t border-borderLight">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm border rounded-md border-borderLight hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            disabled={subOps.length > 0 && !choice}
            onClick={handleApply}
            className={`px-5 py-2 text-sm rounded-md font-semibold transition ${
              (subOps.length > 0 && !choice)
                ? "bg-gray-200 text-gray-400 cursor-not-allowed" 
                : "bg-primary text-lightBg hover:bg-primaryHover"
            }`}
          >
            Apply Operation
          </button>
        </div>
      </div>
    </div>
  );
};

export default OperationPopup;