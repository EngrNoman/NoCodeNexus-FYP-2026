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
      subop === "replace_typos" ||
      subop === "custom_bins" ||
      subop === "equal_width" ||
      subop === "equal_frequency" ||
      subop === "select_column2" ||
      subop === "add" ||
      subop === "subtract"
    );
  };

  const getInputLabel = (subop) => {
    const labels = {
      custom_bins: "Custom Bins (JSON Array)",
      equal_width: "Number of Bins",
      equal_frequency: "Number of Bins",
      select_column2: "Second Column Name",
      add: "Second Column Name",
      subtract: "Second Column Name",
    };
    return labels[subop] || "Input Value";
  };

  const placeholderMap = {
    custom: "Enter custom value",
    fill_custom: "Enter custom date (YYYY-MM-DD)",
    replace_custom: "Enter custom value",
    decimals: "Enter number of decimals (e.g., 2)",
    replace_with_unknown: "Enter valid values (comma-separated)",
    replace_typos: 'Enter typo map JSON (e.g., {"teh": "the", "recieve": "receive"})',
    custom_bins: "e.g., [0, 25, 50, 75, 100]",
    equal_width: "e.g., 5",
    equal_frequency: "e.g., 5",
    select_column2: "Enter column name",
    add: "Enter column name to add",
    subtract: "Enter column name to subtract",
  };

  const getDisplayLabel = (subop) => {
    const specialLabels = {
      select_column2: "Select Second Column",
      equal_width: "Equal Width Binning",
      equal_frequency: "Equal Frequency Binning",
      custom_bins: "Custom Bins",
      add: "Addition",
      subtract: "Subtraction",
    };
    if (specialLabels[subop]) return specialLabels[subop];
    return subop
      .split("_")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
  };

  const isDirectOperation = subOps.length === 0;

  const handleApply = () => {
    if (needsInput(choice) && !extraValue.trim()) {
      alert("Please enter a value");
      return;
    }
    onApply({
      datatype: selectedType,
      operation: selectedOp,
      sub_operation: isDirectOperation ? null : choice,
      extra_value: extraValue || null,
    });
    onClose();
  };

  const getOperationDescription = () => {
    const descriptions = {
      standardize: "Transform data to have mean=0 and standard deviation=1",
      normalize: "Scale data to range [0, 1]",
      sqrt: "Apply square root transformation to the selected column",
      label_encoding: "Convert categorical values to numeric labels",
      one_hot_encoding: "Create binary columns for each category",
      binary_encoding: "Encode categories using binary representation",
      multiplicative_interaction: "Multiply two columns together",
      division_ratio: "Divide one column by another",
      addition_subtraction: "Add or subtract two columns",
    };
    return descriptions[selectedOp] || "";
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-xl shadow-xl w-[480px] max-h-[80vh] overflow-y-auto border border-gray-200 relative">
        <button
          onClick={onClose}
          className="absolute right-3 top-3 hover:bg-gray-100 rounded p-1"
        >
          <X size={20} />
        </button>

        <h2 className="text-lg font-semibold mb-3 capitalize text-gray-900">
          {selectedOp.replace(/_/g, " ")}
        </h2>

        <p className="text-sm text-gray-500 mb-4">
          For category:{" "}
          <span className="font-semibold text-orange-600 capitalize">{selectedType.replace(/_/g, " ")}</span>
        </p>

        {isDirectOperation ? (
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-4">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-orange-600 flex items-center justify-center mt-0.5">
                <svg
                  className="w-3 h-3 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800 mb-1">
                  Ready to apply
                </p>
                <p className="text-xs text-gray-500">
                  {getOperationDescription() || `This operation will be applied to the selected column.`}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-2 mb-4">
            {subOps.map((sub) => (
              <label
                key={sub}
                className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition ${
                  choice === sub
                    ? "bg-orange-50 border-orange-400"
                    : "border-gray-200 hover:border-orange-300"
                }`}
              >
                <input
                  type="radio"
                  name="subop"
                  value={sub}
                  checked={choice === sub}
                  onChange={() => setChoice(sub)}
                  className="w-4 h-4 text-orange-600"
                />
                <span className="text-sm flex-1 text-gray-900">{getDisplayLabel(sub)}</span>
              </label>
            ))}
          </div>
        )}

        {choice && needsInput(choice) && (
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2 text-gray-500">
              {getInputLabel(choice)}
            </label>
            <input
              className="w-full p-3 border rounded-lg border-gray-200 focus:border-orange-600 focus:outline-none text-sm text-gray-900"
              placeholder={placeholderMap[choice]}
              value={extraValue}
              onChange={(e) => setExtraValue(e.target.value)}
            />
          </div>
        )}

        <div className="flex justify-end gap-2 pt-4 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm border rounded-md border-gray-200 hover:bg-gray-50 transition text-gray-900"
          >
            Cancel
          </button>
          <button
            disabled={!isDirectOperation && subOps.length > 0 && !choice}
            onClick={handleApply}
            className={`px-5 py-2 text-sm rounded-md font-semibold transition ${
              (!isDirectOperation && subOps.length > 0 && !choice)
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-orange-600 text-white hover:bg-orange-700"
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
