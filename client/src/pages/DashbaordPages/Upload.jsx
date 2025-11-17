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

  const removeFile = (idx) => setFiles((prev) => prev.filter((_, i) => i !== idx));
  const handleBrowse = () => inputRef.current?.click();

  const handleUpload = async () => {
    if (!files.length) return;
    setUploading(true);
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setErrorMsg("⚠️ Please login first.");
        setUploading(false);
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
            withCredentials: true,
          }
        );
        navigate(`/dashboard/preview/${res.data.file._id}`);
      }
      setFiles([]);
      fetchRecentFiles();
    } catch (err) {
      console.error("❌ Upload error:", err);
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
        withCredentials: true,
      });
      setRecentFiles(Array.isArray(res.data) ? res.data : res.data.files || []);
    } catch (err) {
      console.error("❌ Fetch recent files error:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("⚠️ Please login first.");
        return;
      }
      await axios.delete(`http://localhost:5000/api/files/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRecentFiles((prev) => prev.filter((f) => f._id !== id));
    } catch (err) {
      console.error("❌ Error deleting file:", err);
      alert("❌ Delete failed: " + (err.response?.data?.message || err.message));
    }
  };

  useEffect(() => {
    fetchRecentFiles();
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-lightBg p-6 relative text-primary">
      {/* Error message */}
      {errorMsg && (
        <div className="absolute top-4 right-4 bg-red-500 text-lightBg px-4 py-2 rounded shadow-lg max-w-sm z-[9999] flex items-center">
          <span>{errorMsg}</span>
          <button
            onClick={() => setErrorMsg("")}
            className="ml-3 font-bold text-lightBg/80 hover:text-lightBg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Upload card */}
      <Card className="w-full max-w-2xl p-2 border border-borderLight bg-lightBg">
        <CardContent className="p-8">
          <div
            onClick={handleBrowse}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              if (e.dataTransfer.files.length) handleFiles(e.dataTransfer.files);
            }}
            className="cursor-pointer rounded-2xl border-2 border-dashed border-borderLight p-12 flex flex-col items-center justify-center text-center hover:border-accentBlue/70 transition-all duration-300"
          >
            <UploadCloud className="w-12 h-12 mb-4 text-primaryHover" />
            <p className="text-lg font-medium">{files.length === 0 ? "Drag & drop your files" : `${files.length} file(s) selected`}</p>
            <p className="text-sm text-primaryHover mt-1">
              or <span className="text-accentBlue font-medium">browse</span> to upload
            </p>
            <input
              ref={inputRef}
              type="file"
              className="hidden"
              accept={accepted.join(",")}
              multiple={allowMultiple}
              onChange={(e) => e.target.files && handleFiles(e.target.files)}
            />
          </div>

          {/* File list */}
          {files.length > 0 && (
            <div className="mt-8 space-y-3">
              {files.map((f, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center p-4 rounded-xl border border-borderLight bg-primaryHover/5 hover:bg-primaryHover/10 transition"
                >
                  <p className="text-sm font-medium truncate">{f.name}</p>
                  <button
                    onClick={() => removeFile(idx)}
                    className="text-primaryHover/60 hover:text-red-500 transition"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Actions */}
          {files.length > 0 && (
            <div className="mt-8 flex justify-end gap-3">
              <Button
                variant="outline"
                className="bg-transparent text-primary border border-borderLight hover:bg-primaryHover/10 transition"
                onClick={() => setFiles([])}
              >
                Clear
              </Button>
              <Button
                disabled={uploading}
                className="bg-primary text-lightBg hover:bg-primaryHover shadow-md hover:shadow-lg transition"
                onClick={handleUpload}
              >
                {uploading ? "Uploading..." : "Upload"}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Divider */}
      <div className="w-full max-w-2xl my-8 border-t border-borderLight"></div>

      {/* Recent files */}
      <Card className="w-full max-w-2xl border border-borderLight bg-lightBg">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-primary">
            <Clock className="w-5 h-5 text-accentBlue" />
            Recent Files
          </h2>

          {recentFiles.length === 0 ? (
            <p className="text-sm text-primaryHover">No files uploaded yet.</p>
          ) : (
            <ul className="space-y-3">
              {recentFiles.map((f) => (
                <li
                  key={f._id}
                  className="flex justify-between items-center p-3 rounded-lg border border-borderLight bg-primaryHover/5 hover:bg-primaryHover/10 transition"
                >
                  <div>
                    <p className="text-sm font-medium truncate">{f.originalName}</p>
                    <p className="text-xs text-primaryHover">
                      {new Date(f.createdAt).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      className="bg-primary text-lightBg hover:bg-primaryHover"
                      onClick={() => navigate(`/dashboard/preview/${f._id}`)}
                    >
                      Open
                    </Button>

                    <button onClick={() => handleDelete(f._id)}>
                      <X className="w-4 h-4 text-primaryHover hover:text-red-500" />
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
