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
          setError(
            res.data.message || "❌ File not found. Please upload a file first."
          );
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

  if (loading) return <div className="p-6 text-white">Loading preview...</div>;

  return (
    <div className="p-4 md:p-6 relative min-h-screen text-white">
      {error ? (
        <div className="flex items-center justify-center min-h-[60vh]">
          <div
            className="flex flex-col items-center justify-center gap-4 p-6 
                       border border-white/40 rounded-xl 
                       bg-darkblue/90 shadow-md max-w-md w-full 
                       transition-all duration-300 hover:border-blue-600 hover:shadow-blue-900/40 hover:shadow-lg"
          >
            <p className="text-gray-200 font-medium text-center">{error}</p>
            <Button
              className="border border-white text-white bg-transparent 
                         hover:bg-white hover:text-darkblue px-4 py-2 rounded-lg transition-all"
              onClick={() => navigate("/dashboard/upload")}
            >
              Back to Upload
            </Button>
          </div>
        </div>
      ) : (
        <>
          <h2 className="text-lg md:text-xl font-bold mb-4">
            Preview: {file?.originalName || "Unknown File"}
          </h2>

          {data.length === 0 ? (
            <p className="text-gray-300">No data available in this file.</p>
          ) : (
            <div className="overflow-x-auto border rounded-lg max-h-[70vh]">
              <table className="min-w-full border-collapse">
                <thead className="sticky top-0 bg-gray-200 text-darkblue text-sm md:text-base">
                  <tr>
                    {Object.keys(data[0]).map((col, idx) => (
                      <th
                        key={idx}
                        className="border px-2 py-2 text-left font-semibold"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="text-xs md:text-sm">
                  {data.map((row, i) => (
                    <tr
                      key={i}
                      className="hover:bg-gray-100/80 hover:text-black transition"
                    >
                      {Object.values(row).map((val, j) => (
                        <td key={j} className="border px-2 py-1 whitespace-nowrap">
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

      {/* ✅ Responsive Move to Summary Button */}
      <div className="mt-6 flex justify-center md:justify-end">
        <Button
          className="w-full md:w-auto border border-white text-white bg-transparent 
                     hover:bg-white hover:text-darkblue px-4 py-2 rounded-lg transition-all"
          onClick={() => navigate("/dashboard/summary")}
        >
          Move to Summary
        </Button>
      </div>
    </div>
  );
};

export default Preview;
