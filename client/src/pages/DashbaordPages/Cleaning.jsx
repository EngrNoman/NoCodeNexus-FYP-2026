import React, { useState } from "react";
import { Card } from "../../components/Cardui"; // or your Cardui
import { Button } from "../../components/buttonui"; // or your buttonui
import { X } from "lucide-react";

// Dummy dataset
const dummyData = [
  { Name: "Alice", Age: 23, Gender: "F" },
  { Name: "Bob", Age: 30, Gender: "M" },
  { Name: "Charlie", Age: 25, Gender: "M" },
  { Name: "Dular", Age: 22, Gender: "F" },
];

export default function Cleaning() {
  const [selectedColumn, setSelectedColumn] = useState(null);
  const [activeOption, setActiveOption] = useState(null);

  // Open overlay when column + option selected
  const openOverlay = (option) => {
    if (!selectedColumn) {
      alert("Please select a column first!");
      return;
    }
    setActiveOption(option);
  };

  const closeOverlay = () => setActiveOption(null);

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <div className="w-48 bg-gray-800 text-white flex flex-col items-center py-6 space-y-4 border-r border-gray-700">
        <Button
          variant="outline"
          className="w-32 bg-gray-700 hover:bg-blue-600 border border-gray-600 text-white"
          onClick={() => openOverlay("datatype")}
        >
          Datatype
        </Button>
        <Button
          variant="outline"
          className="w-32 bg-gray-700 hover:bg-blue-600 border border-gray-600 text-white"
          onClick={() => openOverlay("outliers")}
        >
          Outliers
        </Button>
        <Button
          variant="outline"
          className="w-32 bg-gray-700 hover:bg-blue-600 border border-gray-600 text-white"
          onClick={() => openOverlay("encoding")}
        >
          Encoding
        </Button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 overflow-auto">
        <h2 className="text-xl font-bold mb-4 text-white">📊 Data Cleaning</h2>

        {/* Preview Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-700 text-sm">
            <thead>
              <tr className="bg-gray-800 text-gray-300">
                {Object.keys(dummyData[0]).map((col, idx) => (
                  <th
                    key={idx}
                    className={`p-2 border border-gray-700 cursor-pointer ${
                      selectedColumn === col ? "bg-blue-600 text-white" : ""
                    }`}
                    onClick={() => setSelectedColumn(col)}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dummyData.map((row, i) => (
                <tr
                  key={i}
                  className="text-center bg-gray-900 hover:bg-gray-800"
                >
                  {Object.values(row).map((val, j) => (
                    <td key={j} className="p-2 border border-gray-700">
                      {val}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Overlay Modal */}
      {activeOption && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center">
          <Card className="bg-gray-800 p-6 w-96 relative rounded-xl shadow-lg text-white border border-gray-700">
            <button
              className="absolute top-2 right-2 text-gray-400 hover:text-white"
              onClick={closeOverlay}
            >
              <X size={20} />
            </button>

            {/* Overlay Header */}
            <h3 className="text-lg font-semibold mb-4">
              {activeOption.charAt(0).toUpperCase() + activeOption.slice(1)} – Column:{" "}
              <span className="text-blue-400">{selectedColumn}</span>
            </h3>

            {/* Dynamic Content */}
            {activeOption === "datatype" && (
              <div>
                <p className="mb-2 text-sm text-gray-300">
                  File: <b className="text-white">UploadedFile.csv</b>
                </p>
                <p className="mb-2 text-sm text-gray-300">
                  Current Datatype: <b className="text-blue-400">String</b>
                </p>
                <label className="block text-sm mb-1 text-gray-300">Change To:</label>
                <select className="w-full border border-gray-700 bg-gray-900 p-2 rounded text-white">
                  <option>String</option>
                  <option>Integer</option>
                  <option>Float</option>
                  <option>Date</option>
                  <option>Boolean</option>
                </select>
                <Button className="mt-4 w-full bg-blue-600 hover:bg-blue-700">
                  Apply Change
                </Button>
              </div>
            )}

            {activeOption === "outliers" && (
              <div>
                <p className="mb-2 text-sm text-gray-300">
                  Selected column: <b className="text-blue-400">{selectedColumn}</b>
                </p>
                <p className="text-sm mb-2 text-gray-300">Choose outlier handling method:</p>
                <select className="w-full border border-gray-700 bg-gray-900 p-2 rounded text-white">
                  <option>Remove Outliers</option>
                  <option>Replace with Mean</option>
                  <option>Replace with Median</option>
                  <option>Keep As Is</option>
                </select>
                <Button className="mt-4 w-full bg-blue-600 hover:bg-blue-700">
                  Apply
                </Button>
              </div>
            )}

            {activeOption === "encoding" && (
              <div>
                <p className="mb-2 text-sm text-gray-300">
                  Selected column: <b className="text-blue-400">{selectedColumn}</b>
                </p>
                <p className="text-sm mb-2 text-gray-300">Choose encoding method:</p>
                <select className="w-full border border-gray-700 bg-gray-900 p-2 rounded text-white">
                  <option>None</option>
                  <option>Label Encoding</option>
                  <option>One-Hot Encoding</option>
                </select>
                <Button className="mt-4 w-full bg-blue-600 hover:bg-blue-700">
                  Apply
                </Button>
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}
