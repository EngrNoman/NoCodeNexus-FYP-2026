import React, { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { useParams } from "react-router-dom";
import axios from "axios";
import DataTypeSidebar from "../../components/cleaning/DataTypeSidebar";
import DataTable from "../../components/cleaning/DataTable";
import OperationPopup from "../../components/cleaning/OperationPopup";

const Cleaning = () => {
  const { fileId } = useParams();
  const [selectedType, setSelectedType] = useState("");
  const [selectedOp, setSelectedOp] = useState("");
  const [selectedColumn, setSelectedColumn] = useState("");
  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const dataTypes = ["string", "int", "float", "date", "boolean"];

  // Fetch preview data
  useEffect(() => {
    const fetchPreviewData = async () => {
      if (!fileId) return;
      try {
        setLoading(true);
        const token = localStorage.getItem("token");
        const res = await axios.get(
          `http://localhost:5000/api/files/preview/${fileId}`,
          {
            headers: { Authorization: `Bearer ${token}` },
            withCredentials: true,
          }
        );

        if (res.data && Array.isArray(res.data)) {
          setTableData(res.data);
        } else if (res.data?.preview) {
          setTableData(res.data.preview);
        } else {
          setTableData([]);
        }
      } catch (err) {
        console.error("Error fetching preview data:", err);
        setError("Failed to fetch preview data.");
      } finally {
        setLoading(false);
      }
    };

    fetchPreviewData();
  }, [fileId]);

  // 🔹 Handle data type update (backend integration)
  const handleUpdateDtype = async () => {
    if (!fileId || !selectedType) return;
    try {
      const token = localStorage.getItem("token");
      const columnTypes = selectedColumn
        ? [{ column: selectedColumn, dtype: selectedType }]
        : Object.keys(tableData[0] || {}).map((col) => ({
            column: col,
            dtype: selectedType,
          }));

      const res = await axios.post(
        "http://localhost:5000/api/data-cleaning/update-dtype",
        { file_id: fileId, column_types: columnTypes },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );

      console.log("✅ Update Response:", res.data);
      alert("Datatype updated successfully!");
    } catch (error) {
      console.error("Error updating data type:", error);
      alert("Failed to update data type.");
    }
  };

  const handleSelectType = (type) => {
    setSelectedType(type);
    setSelectedOp("");
    setShowDropdown(false);
  };

  const handleOperationClick = (op) => {
    setSelectedOp(op);
    setShowPopup(true);
  };

  return (
    <div className="flex h-screen bg-[#1e293b] text-white">
      {/* Sidebar */}
      <DataTypeSidebar
        selectedType={selectedType}
        selectedOp={selectedOp}
        setSelectedOp={handleOperationClick}
      />

      {/* Main Section */}
      <div className="flex-1 p-6 overflow-auto relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-100 tracking-wide">
            Data Cleaning
          </h1>

          {/* Data Type Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 transition px-4 py-2 rounded-lg text-sm font-semibold"
            >
              {selectedType ? `Type: ${selectedType}` : "Select Data Type"}
              <ChevronDown size={16} />
            </button>

            {showDropdown && (
              <div className="absolute right-0 mt-2 w-40 bg-[#0f172a] border border-gray-700 rounded-lg shadow-lg z-20">
                {dataTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => handleSelectType(type)}
                    className={`w-full text-left px-4 py-2 text-sm capitalize hover:bg-blue-700 transition ${
                      selectedType === type
                        ? "bg-blue-600 text-white"
                        : "text-gray-200"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Info Bar */}
        {(selectedType || selectedColumn || selectedOp) && (
          <div className="p-4 bg-[#334155] border border-gray-700 rounded-md mb-5 shadow-sm">
            {selectedColumn && (
              <p className="text-sm text-gray-300">
                Selected Column:{" "}
                <span className="font-medium text-blue-400">
                  {selectedColumn}
                </span>
              </p>
            )}
            {selectedType && (
              <p className="text-sm text-gray-300">
                Data Type:{" "}
                <span className="font-medium text-blue-400">
                  {selectedType}
                </span>
              </p>
            )}
            {selectedOp && (
              <p className="text-sm text-gray-300">
                Operation:{" "}
                <span className="font-medium text-blue-400">{selectedOp}</span>
              </p>
            )}

            {selectedType && (
              <button
                onClick={handleUpdateDtype}
                className="mt-3 px-4 py-2 bg-darkblue text-white hover:border-white border rounded-md text-sm font-semibold"
              >
                Apply Data Type
              </button>
            )}
          </div>
        )}

        {/* Data Table */}
        <DataTable
          tableData={tableData}
          loading={loading}
          error={error}
          selectedColumn={selectedColumn}
          setSelectedColumn={setSelectedColumn}
        />
      </div>

      {/* Popup */}
      {showPopup && (
        <OperationPopup
          selectedOp={selectedOp}
          selectedType={selectedType}
          onClose={() => setShowPopup(false)}
        />
      )}
    </div>
  );
};

export default Cleaning;
