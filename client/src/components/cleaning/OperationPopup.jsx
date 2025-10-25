import React from "react";
import { X } from "lucide-react";

const OperationPopup = ({ selectedOp, selectedType, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 backdrop-blur-sm">
      <div className="bg-[#1e293b] p-6 rounded-2xl w-[420px] text-white shadow-2xl relative transition-all duration-300 animate-fadeIn">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-white transition"
        >
          <X size={20} />
        </button>
        <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">
          {selectedOp}
        </h3>
        <p className="text-sm text-gray-300 mb-4">
          Perform operation for{" "}
          <span className="font-semibold text-blue-400">{selectedType}</span> type.
        </p>
        <div className="bg-gray-800 p-4 rounded-lg text-center">
          <p className="text-gray-400 italic">
            Operation interface will appear here...
          </p>
        </div>
      </div>
    </div>
  );
};

export default OperationPopup;
