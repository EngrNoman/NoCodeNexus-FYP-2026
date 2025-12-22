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
        setTableData(res.data);
      } else if (res.data?.preview) {
        setTableData(res.data.preview);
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

  // 🔹 Download updated file
 const handleDownload = async () => {
  try {
    const token = localStorage.getItem("token");

    const res = await axios.post(
      "http://localhost:5000/api/file/download",
      { file_id: fileId }, // ⭐ FIXED KEY
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        withCredentials: true, // ⭐ IMPORTANT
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
      err?.response?.data?.message ||
      "Failed to download dataset."
    );
  }
};

  const columns = tableData.length > 0 ? Object.keys(tableData[0]) : [];

  return (
    <div className="min-h-screen bg-lightBg p-6 text-primary">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Download Cleaned Dataset</h1>

        <button
          onClick={handleDownload}
          className="
            px-5 py-2
            rounded-lg
            bg-primary
            text-lightBg
            text-sm font-semibold
            shadow-md
            hover:bg-primaryHover
            transition
          "
        >
          Download Dataset ↓
        </button>
      </div>

      {/* Table */}
      <div className="bg-white border border-borderLight rounded-lg shadow-sm overflow-auto">
        {loading && (
          <p className="p-4 text-sm text-primaryHover">Loading preview...</p>
        )}

        {error && (
          <p className="p-4 text-sm text-red-500">{error}</p>
        )}

        {!loading && !error && tableData.length === 0 && (
          <p className="p-4 text-sm text-primaryHover">
            No data available to preview.
          </p>
        )}

        {!loading && tableData.length > 0 && (
          <table className="min-w-full border-collapse">
            <thead className="bg-primary text-lightBg text-sm">
              <tr>
                {columns.map((col) => (
                  <th
                    key={col}
                    className="px-4 py-2 text-left font-semibold border-b"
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
                  className="odd:bg-gray-50 hover:bg-primary/5 transition"
                >
                  {columns.map((col) => (
                    <td
                      key={col}
                      className="px-4 py-2 text-sm border-b"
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
