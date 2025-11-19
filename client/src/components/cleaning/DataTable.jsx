import React, { useState } from "react";

const DataTable = ({ tableData, loading, error, selectedColumn, setSelectedColumn,setSelectedType,  // <-- new
  setSelectedOp  }) => {
  const [selectAll, setSelectAll] = useState(false);
  const [hoverColumn, setHoverColumn] = useState(""); // Track hovered column

  if (loading)
    return <div className="text-primaryHover text-sm">Loading table...</div>;
  if (error)
    return <div className="text-red-500 text-sm">Error: {error}</div>;
  if (!tableData || tableData.length === 0)
    return <div className="text-primaryHover text-sm">No data available</div>;

  const headers = Object.keys(tableData[0]);

  const handleColumnClick = (column) => {
    if (selectedColumn === column) {
      setSelectedColumn("");
    } else {
      setSelectedColumn(column);
      // Reset selected data type & operation when a new column is selected
    setSelectedType("");  // <-- add this line
    setSelectedOp("");    // <-- add this line
      setSelectAll(false);
    }
  };

  const handleSelectAll = () => {
    setSelectAll(!selectAll);
    setSelectedColumn("");
  };

  return (
    <div className="overflow-auto border border-borderLight rounded-lg shadow-md bg-lightBg">
      {/* Header */}
      <div className="flex justify-between items-center p-3 border-b border-borderLight bg-lightBg">
        <h2 className="text-sm font-semibold text-primary">Data Preview</h2>
        <button
          onClick={handleSelectAll}
          className={`text-xs px-3 py-1 rounded-md border transition ${
            selectAll
              ? "bg-accentBlue border-accentBlue text-primary"
              : "border-borderLight text-primaryHover hover:border-accentBlue"
          }`}
        >
          {selectAll ? "Unselect All" : "Select Whole Table"}
        </button>
      </div>

      {/* Table */}
      <table className="min-w-full text-sm text-left text-primaryHover">
        <thead className="bg-lightBg border-b border-borderLight">
          <tr>
            {headers.map((col) => (
              <th
                key={col}
                onClick={() => handleColumnClick(col)}
                onMouseEnter={() => setHoverColumn(col)}
                onMouseLeave={() => setHoverColumn("")}
                className={`px-4 py-2 font-semibold cursor-pointer transition ${
                  selectAll || selectedColumn === col
                    ? "bg-accentBlue text-primary"
                    : hoverColumn === col
                    ? "bg-accentBlue/10 text-primaryHover"
                    : "hover:bg-accentBlue/10 text-primaryHover"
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
              className={`border-b border-borderLight ${
                idx % 2 === 0 ? "bg-lightBg" : "bg-[#f5f5f5]"
              }`}
            >
              {headers.map((col) => (
                <td
                  key={col}
                  className={`px-4 py-2 transition ${
                    selectAll || selectedColumn === col
                      ? "bg-accentBlue/20 text-primary"
                      : hoverColumn === col
                      ? "bg-accentBlue/10 text-primary"
                      : "text-primary"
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
