import React from "react";
import { ChevronDown } from "lucide-react";
import { DATA_TYPES, labelForType } from "./hooks/useCleaningState";

const CleaningHeader = ({ selectedType, showDropdown, setShowDropdown, onSelectType }) => {
  return (
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-2xl font-bold text-gray-900">Data Cleaning</h1>

      <div className="relative">
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 transition px-4 py-2 rounded-lg text-sm font-semibold text-white"
        >
          {selectedType ? `Type: ${labelForType(selectedType)}` : "Select Data Type"}
          <ChevronDown size={16} className="text-white" />
        </button>

        {showDropdown && (
          <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
            {DATA_TYPES.map((type) => (
              <button
                key={type}
                onClick={() => onSelectType(type)}
                className={`w-full text-left px-4 py-2 text-sm capitalize transition 
                  ${selectedType === type
                    ? "bg-orange-500 text-white"
                    : "text-gray-700 hover:bg-orange-50"}`}
              >
                {labelForType(type)}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CleaningHeader;