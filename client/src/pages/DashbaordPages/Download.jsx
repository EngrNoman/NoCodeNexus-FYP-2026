import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const Download = () => {
  const { fileId } = useParams();

  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // 🔹 Fetch latest preview data (after cleaning)
  const fetchPreviewData = async () => {
    if (!fileId) return;

    try {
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

      if (Array.isArray(res.data)) {
        setTableData(res.data.slice(0, 50));
      } else if (res.data?.preview) {
        setTableData(res.data.preview.slice(0, 50));
      } else {
        setTableData([]);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to load preview data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPreviewData();
  }, [fileId]);

  // 🔹 Download updated file (full dataset)
  const handleDownload = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/api/file/download",
        { file_id: fileId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          withCredentials: true,
          responseType: "blob",
        }
      );

      // 🔹 Create file from blob
      const blob = new Blob([res.data], {
        type: res.headers["content-type"],
      });

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;

      // 🔹 Try to get filename from backend
      const contentDisposition = res.headers["content-disposition"];
      let fileName = `cleaned_dataset_${fileId}.csv`;

      if (contentDisposition) {
        const match = contentDisposition.match(/filename="?(.+)"?/);
        if (match?.[1]) fileName = match[1];
      }

      link.download = fileName;
      document.body.appendChild(link);
      link.click();

      link.remove();
      window.URL.revokeObjectURL(url);

      toast.success("Dataset downloaded successfully!");
    } catch (err) {
      console.error("DOWNLOAD ERROR →", err);

      toast.error(
        err?.response?.data?.message || "Failed to download dataset."
      );
    }
  };

  const columns = tableData.length > 0 ? Object.keys(tableData[0]) : [];

  return (
    <div className="min-h-screen bg-white p-6 text-gray-900">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-2xl font-bold text-gray-900">
          Download Cleaned Dataset
        </h1>

        <button
          onClick={handleDownload}
          className="
            px-5 py-2
            rounded-lg
            bg-orange-600
            text-white
            text-sm font-semibold
            shadow-md
            hover:bg-orange-700
            transition
          "
        >
          Download Dataset ↓
        </button>
      </div>

      {/* Preview note */}
      <p className="text-sm text-gray-500 mb-4">
        Showing a preview of the first 50 rows. Download to get the full
        dataset.
      </p>

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-auto">
        {loading && (
          <p className="p-4 text-sm text-gray-500">Loading preview...</p>
        )}

        {error && <p className="p-4 text-sm text-red-500">{error}</p>}

        {!loading && !error && tableData.length === 0 && (
          <p className="p-4 text-sm text-gray-500">
            No data available to preview.
          </p>
        )}

        {!loading && tableData.length > 0 && (
          <table className="min-w-full border-collapse">
            <thead className="bg-orange-600 text-white text-sm">
              <tr>
                {columns.map((col) => (
                  <th
                    key={col}
                    className="px-4 py-2 text-left font-semibold border-b border-orange-700"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {tableData.map((row, idx) => (
                <tr
                  key={idx}
                  className="odd:bg-gray-50 hover:bg-orange-50 transition"
                >
                  {columns.map((col) => (
                    <td
                      key={col}
                      className="px-4 py-2 text-sm border-b border-gray-200"
                    >
                      {row[col] !== null && row[col] !== undefined
                        ? String(row[col])
                        : "-"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Download;