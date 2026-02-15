import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { UploadCloud, X, Clock } from "lucide-react";
import { Button } from "../../components/buttonui";
import { Card, CardContent } from "../../components/Cardui";
import axios from "axios";

export default function Upload({
  accepted = [".csv", ".tsv", ".xlsx", ".xls"],
  allowMultiple = true,
}) {
  const inputRef = useRef(null);
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [recentFiles, setRecentFiles] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const handleFiles = (fileList) => {
    const chosen = Array.from(fileList);
    const invalidFiles = chosen.filter(
      (file) =>
        !accepted.includes(
          file.name.slice(file.name.lastIndexOf(".")).toLowerCase()
        )
    );

    if (invalidFiles.length > 0) {
      setErrorMsg(
        `⚠️ Invalid file type: ${invalidFiles
          .map((f) => f.name)
          .join(", ")}. Allowed: ${accepted.join(", ")}`
      );
      return;
    }

    setErrorMsg("");
    setFiles((prev) => (allowMultiple ? [...prev, ...chosen] : [chosen[0]]));
  };

  const removeFile = (idx) =>
    setFiles((prev) => prev.filter((_, i) => i !== idx));

  const handleBrowse = () => inputRef.current?.click();

  const handleUpload = async () => {
    if (!files.length) return;
    setUploading(true);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setErrorMsg("⚠️ Please login first.");
        return;
      }

      for (const file of files) {
        const formData = new FormData();
        formData.append("file", file);

        const res = await axios.post(
          "http://localhost:5000/api/files/upload",
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        navigate(`/dashboard/preview/${res.data.file._id}`);
      }

      setFiles([]);
      fetchRecentFiles();
    } catch (err) {
      setErrorMsg("❌ Upload failed: " + (err.response?.data?.error || err.message));
    } finally {
      setUploading(false);
    }
  };

  const fetchRecentFiles = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const res = await axios.get("http://localhost:5000/api/files/recent", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setRecentFiles(Array.isArray(res.data) ? res.data : res.data.files || []);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return alert("Please login first.");

      await axios.delete(`http://localhost:5000/api/files/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setRecentFiles((prev) => prev.filter((f) => f._id !== id));
    } catch (err) {
      alert("Delete failed.");
    }
  };

  useEffect(() => {
    fetchRecentFiles();
  }, []);

  return (
    <div className="min-h-screen bg-white p-6 text-gray-900">
      {errorMsg && (
        <div className="fixed top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 z-50">
          <span>{errorMsg}</span>
          <button onClick={() => setErrorMsg("")}>
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <Card className="max-w-2xl mx-auto border border-gray-200 bg-white">
        <CardContent className="p-8">
          <div
            onClick={handleBrowse}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              if (e.dataTransfer.files.length)
                handleFiles(e.dataTransfer.files);
            }}
            className="cursor-pointer rounded-xl border-2 border-dashed border-gray-300 p-12 flex flex-col items-center text-center hover:border-orange-400 transition"
          >
            <UploadCloud className="w-12 h-12 mb-4 text-orange-500" />
            <p className="text-lg font-medium">
              {files.length === 0
                ? "Drag & drop your files"
                : `${files.length} file(s) selected`}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              or <span className="text-orange-500 font-medium">browse</span>
            </p>

            <input
              ref={inputRef}
              type="file"
              className="hidden"
              accept={accepted.join(",")}
              multiple={allowMultiple}
              onChange={(e) => handleFiles(e.target.files)}
            />
          </div>

          {files.length > 0 && (
            <div className="mt-6 space-y-3">
              {files.map((f, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center p-3 border border-gray-200 rounded-lg bg-gray-50"
                >
                  <p className="text-sm truncate">{f.name}</p>
                  <button
                    onClick={() => removeFile(idx)}
                    className="text-gray-400 hover:text-red-500"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {files.length > 0 && (
            <div className="mt-6 flex justify-end gap-3">
              <Button
                variant="outline"
                className="border border-gray-300 text-gray-700 hover:bg-gray-100"
                onClick={() => setFiles([])}
              >
                Clear
              </Button>
              <Button
                disabled={uploading}
                className="bg-orange-500 text-white hover:bg-orange-600"
                onClick={handleUpload}
              >
                {uploading ? "Uploading..." : "Upload"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="max-w-2xl mx-auto mt-10 border border-gray-200 bg-white">
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-orange-500" />
            Recent Files
          </h2>

          {recentFiles.length === 0 ? (
            <p className="text-sm text-gray-500">No files uploaded yet.</p>
          ) : (
            <ul className="space-y-3">
              {recentFiles.map((f) => (
                <li
                  key={f._id}
                  className="flex justify-between items-center p-3 border border-gray-200 rounded-lg bg-gray-50"
                >
                  <div>
                    <p className="text-sm font-medium truncate">
                      {f.originalName}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(f.createdAt).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      className="bg-orange-500 text-white hover:bg-orange-600"
                      onClick={() =>
                        navigate(`/dashboard/preview/${f._id}`)
                      }
                    >
                      Open
                    </Button>
                    <button onClick={() => handleDelete(f._id)}>
                      <X className="w-4 h-4 text-gray-400 hover:text-red-500" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
