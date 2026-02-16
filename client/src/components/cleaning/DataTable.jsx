import React, { useState } from "react";

const DataTable = ({
  tableData,
  loading,
  error,
  selectedColumn,
  setSelectedColumn,
  setSelectedType,
  setSelectedOp,
  selectAll,      // Add this prop
  setSelectAll,   // Add this prop
}) => {
  const [hoverColumn, setHoverColumn] = useState("");

  if (loading)
    return <div className="text-gray-500 text-sm">Loading table...</div>;
  if (error)
    return <div className="text-red-500 text-sm">Error: {error}</div>;
  if (!tableData || tableData.length === 0)
    return <div className="text-gray-500 text-sm">No data available</div>;

  const headers = Object.keys(tableData[0]);

  const handleColumnClick = (column) => {
    if (selectedColumn === column) {
      setSelectedColumn("");
    } else {
      setSelectedColumn(column);
      setSelectedType("");
      setSelectedOp("");
      setSelectAll(false); // Deselect whole table when clicking a column
    }
  };

  const handleSelectAll = () => {
    const newSelectAll = !selectAll;
    setSelectAll(newSelectAll);
    if (newSelectAll) {
      setSelectedColumn("");
      setSelectedType("");
      setSelectedOp("");
    }
  };

  return (
    <div className="overflow-auto border border-gray-200 rounded-lg shadow-md bg-white">
      {/* Header */}
      <div className="flex justify-between items-center p-3 border-b border-gray-200 bg-white">
        <h2 className="text-sm font-semibold text-gray-900">Data Preview</h2>
        <button
          onClick={handleSelectAll}
          className={`text-xs px-3 py-1 rounded-md border transition ${
            selectAll
              ? "bg-orange-500 border-orange-500 text-white"
              : "border-gray-200 text-gray-700 hover:border-orange-500 hover:text-orange-600"
          }`}
        >
          {selectAll ? "Unselect All" : "Select Whole Table"}
        </button>
      </div>

      {/* Table */}
      <table className="min-w-full text-sm text-left text-gray-700">
        <thead className="bg-white border-b border-gray-200">
          <tr>
            {headers.map((col) => (
              <th
                key={col}
                onClick={() => handleColumnClick(col)}
                onMouseEnter={() => setHoverColumn(col)}
                onMouseLeave={() => setHoverColumn("")}
                className={`px-4 py-2 font-semibold cursor-pointer transition ${
                  selectAll || selectedColumn === col
                    ? "bg-orange-100 text-orange-600"
                    : hoverColumn === col
                    ? "bg-orange-50 text-gray-900"
                    : "hover:bg-orange-50 text-gray-900"
                }`}
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tableData.slice(0, 50).map((row, idx) => (
            <tr
              key={idx}
              className={`border-b border-gray-200 ${
                idx % 2 === 0 ? "bg-white" : "bg-gray-50"
              }`}
            >
              {headers.map((col) => (
                <td
                  key={col}
                  className={`px-4 py-2 transition ${
                    selectAll || selectedColumn === col
                      ? "bg-orange-100 text-orange-600"
                      : hoverColumn === col
                      ? "bg-orange-50 text-gray-900"
                      : "text-gray-900"
                  }`}
                >
                  {String(row[col])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;