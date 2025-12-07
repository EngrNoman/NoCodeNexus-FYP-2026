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
      subop === "replace_custom" ||
      subop === "decimals" ||
      subop === "replace_with_unknown" ||
      subop === "replace_typos"
    );
  };

  const placeholderMap = {
    custom: "Enter custom value",
    replace_custom: "Enter custom value",
    decimals: "Enter number of decimals",
    replace_with_unknown: "Enter valid values (comma-separated)",
    replace_typos: "Enter typo map JSON",
  };

  const handleApply = () => {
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
      <div className="bg-lightBg p-6 rounded-xl shadow-xl w-[430px] border border-borderLight relative">
        <button onClick={onClose} className="absolute right-3 top-3">
          <X size={20} />
        </button>

        <h2 className="text-lg font-semibold mb-3 capitalize">
          {selectedOp.replace(/_/g, " ")}
        </h2>

        <p className="text-sm text-primaryHover mb-4">
          For datatype:{" "}
          <span className="font-semibold text-accentBlue">{selectedType}</span>
        </p>

        <div className="space-y-3">
          {subOps.map((sub) => (
            <label
              key={sub}
              className={`flex items-center gap-3 p-2 border rounded-lg cursor-pointer ${
                choice === sub ? "bg-accentBlue/10 border-accentBlue" : "border-borderLight"
              }`}
            >
              <input
                type="radio"
                name="subop"
                value={sub}
                checked={choice === sub}
                onChange={() => setChoice(sub)}
              />
              <span className="text-sm capitalize">{sub.replace(/_/g, " ")}</span>
            </label>
          ))}

          {choice && needsInput(choice) && (
            <input
              className="w-full p-2 border rounded-md border-borderLight"
              placeholder={placeholderMap[choice]}
              value={extraValue}
              onChange={(e) => setExtraValue(e.target.value)}
            />
          )}
        </div>

        <div className="flex justify-end mt-5 gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm border rounded-md border-borderLight"
          >
            Cancel
          </button>
          <button
            disabled={!choice}
            onClick={handleApply}
            className={`px-4 py-2 text-sm rounded-md font-semibold ${
              choice ? "bg-primary text-lightBg" : "bg-gray-200 text-gray-400"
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
