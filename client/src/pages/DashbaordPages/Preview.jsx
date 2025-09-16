import React, { useEffect, useState } from "react";
import axios from "axios";

const Preview = ({ filename }) => {
  const [data, setData] = useState({ columns: [], rows: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!filename) return;

    axios
      .get(`http://localhost:8000/preview/${filename}`)
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [filename]);

  if (loading) {
    return <p className="p-6 text-gray-500">Loading preview...</p>;
  }

  if (!data.columns.length) {
    return <p className="p-6 text-red-500">No data found for this file.</p>;
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Dataset Preview</h2>

      <div className="overflow-x-auto max-h-[500px] overflow-y-auto border rounded-lg shadow">
        <table className="min-w-full border-collapse border border-gray-300 text-sm">
          <thead className="bg-gray-100">
            <tr>
              {data.columns.map((col, i) => (
                <th
                  key={i}
                  className="border border-gray-300 px-4 py-2 text-left font-medium"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row, i) => (
              <tr key={i} className="hover:bg-gray-50">
                {data.columns.map((col, j) => (
                  <td key={j} className="border border-gray-300 px-4 py-2">
                    {row[col] !== undefined ? row[col] : ""}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Preview;
