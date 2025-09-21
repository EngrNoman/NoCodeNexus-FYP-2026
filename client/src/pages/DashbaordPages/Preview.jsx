import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "../../components/buttonui";

const Preview = () => {
  const { fileId } = useParams();
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPreview = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("token");
        if (!token) {
          setError("⚠️ Please login first.");
          return;
        }

        const res = await axios.get(
          `http://localhost:5000/api/files/preview/${fileId}`,
          {
            headers: { Authorization: `Bearer ${token}` },
            withCredentials: true,
          }
        );

        if (!res.data.success) {
          setError(res.data.message || "❌ File not found. Please upload a file first.");
          return;
        }

        setFile({ originalName: res.data.filename });
        setData(res.data.preview?.slice(0, 50) || []);
      } catch (err) {
        console.error("Error fetching preview:", err);
        if (err.response?.status === 404) {
          setError("❌ File not found. Please upload a file first.");
        } else {
          setError("❌ Failed to load preview. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchPreview();
  }, [fileId]);

  if (loading) return <div className="p-6">Loading preview...</div>;

  return (
    <div className="p-6">
      {error ? (
        <div className="flex flex-col items-center justify-center gap-4 p-6 bg-yellow-50 border border-yellow-200 rounded">
          <p className="text-yellow-800 font-medium">{error}</p>
          <Button
            className="bg-blue-500 text-white hover:bg-blue-600"
            onClick={() => navigate("/dashboard/dashboard/upload")}
          >
            Back to Upload
          </Button>
        </div>
      ) : (
        <>
          <h2 className="text-xl font-bold mb-4">
            Preview: {file?.originalName || "Unknown File"}
          </h2>

          {data.length === 0 ? (
            <p>No data available in this file.</p>
          ) : (
            <div className="overflow-x-auto border rounded">
              <table className="min-w-full border">
                <thead>
                  <tr>
                    {Object.keys(data[0]).map((col, idx) => (
                      <th key={idx} className="border px-2 py-1 bg-gray-100">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.map((row, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      {Object.values(row).map((val, j) => (
                        <td key={j} className="border px-2 py-1">
                          {val}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Preview;
