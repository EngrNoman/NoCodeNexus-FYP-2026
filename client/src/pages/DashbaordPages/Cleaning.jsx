import React, { useState, useEffect } from "react";
import { Card } from "../../components/Cardui";
import { Button } from "../../components/buttonui";
import { X } from "lucide-react";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function Cleaning() {
  const { fileId } = useParams();
  const [data, setData] = useState([]);
  const [selectedColumn, setSelectedColumn] = useState(null);
  const [activeOption, setActiveOption] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectAll, setSelectAll] = useState(false);
  const [error, setError] = useState("");
  const [columnTypes, setColumnTypes] = useState({});
  const [selectedType, setSelectedType] = useState("");

  // Mapping: which operations are available for each datatype
  const operationsByType = {
    int: ["outliers", "missing"],
    float: ["outliers", "missing"],
    string: ["encoding", "missing"],
    boolean: ["encoding"],
    null: ["missing"],
    date: ["missing"],
  };

  // ✅ Fetch preview data
  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!fileId) return;
        setLoading(true);
        setError("");

        const token = localStorage.getItem("token");
        const res = await axios.get(
          `http://localhost:5000/api/files/preview/${fileId}`,
          {
            headers: { Authorization: `Bearer ${token}` },
            withCredentials: true,
          }
        );

        console.log("Cleaning Data Response:", res.data);

        if (res.data && Array.isArray(res.data)) {
          setData(res.data);
        } else if (res.data?.preview) {
          setData(res.data.preview);
        } else {
          setData([]);
        }
      } catch (err) {
        console.error("❌ Error fetching data:", err.response || err.message);
        setError("Failed to fetch preview data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [fileId]);

  // ✅ Sidebar buttons dynamic display
  const getAvailableOptions = () => {
    if (!selectedColumn && !selectAll) return ["datatype"];
    const dtype = columnTypes[selectedColumn];
    if (!dtype) return ["datatype"];
    return ["datatype", ...(operationsByType[dtype] || [])];
  };

  // ✅ Overlay open logic
  const openOverlay = (option) => {
    if (!selectedColumn && !selectAll) {
      alert("Please select a column or select all first!");
      return;
    }

    // Only allow further operations after datatype is defined
    if (option !== "datatype" && !columnTypes[selectedColumn]) {
      alert("Please select datatype first!");
      return;
    }

    setActiveOption(option);
  };

  const closeOverlay = () => setActiveOption(null);

  const handleSelectAll = () => {
    setSelectAll(!selectAll);
    setSelectedColumn(null);
  };

  // ✅ Update datatype via API
  const applyDatatype = async () => {
    if (!selectedType) {
      alert("Please select a datatype.");
      return;
    }
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "http://localhost:5000/api/data-cleaning/update-dtypes",
        {
          fileId,
          column: selectedColumn,
          newType: selectedType.toLowerCase(),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.success) {
        setColumnTypes((prev) => ({
          ...prev,
          [selectedColumn]: selectedType.toLowerCase(),
        }));
        alert(`Datatype updated to ${selectedType} for ${selectedColumn}`);
        setActiveOption(null);
      } else {
        alert(res.data.message || "Failed to update datatype");
      }
    } catch (err) {
      console.error("Error updating datatype:", err);
      alert("Error updating datatype");
    }
  };

  // ✅ Early return if fileId missing
  if (!fileId) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-900 text-gray-300">
        <Card className="bg-gray-800 text-center p-8 rounded-xl border border-gray-700 shadow-lg">
          <h2 className="text-xl font-semibold mb-2">⚠️ No File Selected</h2>
          <p className="text-sm text-gray-400">
            Please upload or select a file first to start data cleaning.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <div className="w-48 bg-gray-800 text-white flex flex-col items-center py-6 space-y-4 border-r border-gray-700">
        <Button
          variant="outline"
          className={`w-32 ${
            selectAll ? "bg-blue-600" : "bg-gray-700"
          } hover:bg-blue-600 border border-gray-600 text-white`}
          onClick={handleSelectAll}
        >
          {selectAll ? "Deselect All" : "Select All"}
        </Button>

        {getAvailableOptions().map((opt) => (
          <Button
            key={opt}
            variant="outline"
            className="w-32 bg-gray-700 hover:bg-blue-600 border border-gray-600 text-white"
            onClick={() => openOverlay(opt)}
          >
            {opt.charAt(0).toUpperCase() + opt.slice(1)}
          </Button>
        ))}
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 overflow-auto">
        <h2 className="text-xl font-bold mb-4 text-white">📊 Data Cleaning</h2>

        {loading ? (
          <p className="text-gray-400 text-center">Loading data...</p>
        ) : error ? (
          <p className="text-red-400 text-center">{error}</p>
        ) : data.length === 0 ? (
          <p className="text-gray-400 text-center">No data found for this file.</p>
        ) : (
          <div
            className="relative overflow-x-auto mt-4"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            <style>
              {`
                ::-webkit-scrollbar {
                  display: none;
                }
              `}
            </style>

            <div className="absolute top-2 right-2">
              <input
                type="checkbox"
                checked={selectAll}
                onChange={handleSelectAll}
                className="w-5 h-5 accent-blue-600 cursor-pointer"
                title="Select all columns"
              />
            </div>

            <table className="w-full border-collapse border border-gray-700 text-sm">
              <thead>
                <tr className="bg-gray-800 text-gray-300">
                  {Object.keys(data[0]).map((col, idx) => (
                    <th
                      key={idx}
                      className={`p-2 border border-gray-700 cursor-pointer ${
                        selectedColumn === col || selectAll
                          ? "bg-blue-600 text-white"
                          : ""
                      }`}
                      onClick={() => {
                        setSelectedColumn(col);
                        setSelectAll(false);
                      }}
                    >
                      {col}
                      {columnTypes[col] && (
                        <span className="ml-1 text-xs text-gray-400">
                          ({columnTypes[col]})
                        </span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.map((row, i) => (
                  <tr
                    key={i}
                    className="text-center bg-gray-900 hover:bg-gray-800 transition"
                  >
                    {Object.values(row).map((val, j) => (
                      <td key={j} className="p-2 border border-gray-700">
                        {val !== null && val !== undefined ? val.toString() : "-"}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Overlay Modal */}
      {activeOption && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
          <Card className="bg-gray-800 p-6 w-96 relative rounded-xl shadow-lg text-white border border-gray-700">
            <button
              className="absolute top-2 right-2 text-gray-400 hover:text-white"
              onClick={closeOverlay}
            >
              <X size={20} />
            </button>

            <h3 className="text-lg font-semibold mb-4">
              {activeOption.charAt(0).toUpperCase() + activeOption.slice(1)} –{" "}
              {selectAll ? (
                <span className="text-blue-400">All Columns</span>
              ) : (
                <span className="text-blue-400">{selectedColumn}</span>
              )}
            </h3>

            {activeOption === "datatype" && (
              <div>
                <label className="block text-sm mb-1 text-gray-300">
                  Change Datatype To:
                </label>
                <select
                  className="w-full border border-gray-700 bg-gray-900 p-2 rounded text-white"
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                >
                  <option value="">Select Type</option>
                  <option value="string">String</option>
                  <option value="int">Integer</option>
                  <option value="float">Float</option>
                  <option value="date">Date</option>
                  <option value="boolean">Boolean</option>
                  <option value="null">Null</option>
                </select>
                <Button
                  className="mt-4 w-full bg-blue-600 hover:bg-blue-700"
                  onClick={applyDatatype}
                >
                  Apply
                </Button>
              </div>
            )}

            {/* Other cleaning operations */}
            {activeOption === "outliers" && (
              <div>
                <label className="block text-sm mb-1 text-gray-300">
                  Outlier Handling Method:
                </label>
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
                <label className="block text-sm mb-1 text-gray-300">
                  Encoding Method:
                </label>
                <select className="w-full border border-gray-700 bg-gray-900 p-2 rounded text-white">
                  <option>Label Encoding</option>
                  <option>One-Hot Encoding</option>
                </select>
                <Button className="mt-4 w-full bg-blue-600 hover:bg-blue-700">
                  Apply
                </Button>
              </div>
            )}

            {activeOption === "missing" && (
              <div>
                <label className="block text-sm mb-1 text-gray-300">
                  Handle Missing Values:
                </label>
                <select className="w-full border border-gray-700 bg-gray-900 p-2 rounded text-white">
                  <option>Remove Rows</option>
                  <option>Fill with Mean</option>
                  <option>Fill with Median</option>
                  <option>Fill with Mode</option>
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
