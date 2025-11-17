import React from "react";
import { X } from "lucide-react";

const OperationPopup = ({ selectedOp, selectedType, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/30 flex justify-center items-center z-50 backdrop-blur-sm">
      <div className="bg-lightBg p-6 rounded-2xl w-[420px] text-primary shadow-2xl relative transition-all duration-300 animate-fadeIn border border-borderLight">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-primaryHover hover:text-primary transition"
        >
          <X size={20} />
        </button>

        {/* Title */}
        <h3 className="text-lg font-semibold mb-4 border-b border-borderLight pb-2">
          {selectedOp}
        </h3>

        {/* Description */}
        <p className="text-sm text-primaryHover mb-4">
          Perform operation for{" "}
          <span className="font-semibold text-accentBlue">{selectedType}</span> type.
        </p>

        {/* Placeholder content */}
        <div className="bg-lightBg border border-borderLight p-4 rounded-lg text-center">
          <p className="text-primaryHover italic">
            Operation interface will appear here...
          </p>
        </div>
      </div>
    </div>
  );
};

export default OperationPopup;
