import React, { useState } from "react";

const DataTable = ({
  tableData,
  loading,
  error,
  selectedColumn,
  setSelectedColumn,
}) => {
  const [selectAll, setSelectAll] = useState(false);

  if (loading)
    return <div className="text-gray-400 text-sm">Loading table...</div>;
  if (error)
    return <div className="text-red-400 text-sm">Error: {error}</div>;
  if (!tableData || tableData.length === 0)
    return <div className="text-gray-400 text-sm">No data available</div>;

  const headers = Object.keys(tableData[0]);

  const handleColumnClick = (column) => {
    if (selectedColumn === column) {
      setSelectedColumn("");
    } else {
      setSelectedColumn(column);
      setSelectAll(false);
    }
  };

  const handleSelectAll = () => {
    setSelectAll(!selectAll);
    setSelectedColumn("");
  };

  return (
    <div className="overflow-auto border border-gray-700 rounded-lg shadow-md">
      <div className="flex justify-between items-center bg-[#0f172a] p-3 border-b border-gray-700">
        <h2 className="text-sm font-semibold text-gray-200">Data Preview</h2>
        <button
          onClick={handleSelectAll}
          className={`text-xs px-3 py-1 rounded-md border ${
            selectAll
              ? "bg-blue-600 border-blue-600"
              : "border-gray-600 hover:border-blue-500"
          }`}
        >
          {selectAll ? "Unselect All" : "Select Whole Table"}
        </button>
      </div>

      <table className="min-w-full text-sm text-left text-gray-300">
        <thead className="bg-[#1e293b] border-b border-gray-700">
          <tr>
            {headers.map((col) => (
              <th
                key={col}
                className={`px-4 py-2 font-semibold cursor-pointer transition ${
                  selectedColumn === col
                    ? "bg-blue-700 text-white"
                    : "hover:bg-[#334155]"
                }`}
                onClick={() => handleColumnClick(col)}
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tableData.slice(0, 50).map((row, idx) => (
            <tr key={idx} className="border-b border-gray-700">
              {headers.map((col) => (
                <td
                  key={col}
                  className={`px-4 py-2 ${
                    selectAll || selectedColumn === col
                      ? "bg-[#334155]"
                      : "bg-[#0f172a]"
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
