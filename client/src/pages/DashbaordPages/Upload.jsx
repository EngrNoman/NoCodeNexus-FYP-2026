import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UploadCloud, X } from "lucide-react";
import { Button } from "../../components/buttonui";
import { Card, CardContent } from "../../components/Cardui";

export default function Upload({
  onUpload,
  accepted = [".csv", ".tsv", ".xlsx", ".xls", ".json"],
  allowMultiple = true,
}) {
  const inputRef = useRef(null);
  const [files, setFiles] = useState([]);
  const navigate = useNavigate();

  const handleFiles = (fileList) => {
    const chosen = Array.from(fileList);
    setFiles(allowMultiple ? [...files, ...chosen] : [chosen[0]]);
  };

  const removeFile = (idx) =>
    setFiles((prev) => prev.filter((_, i) => i !== idx));

  const handleBrowse = () => inputRef.current?.click();

  const handleUpload = () => {
    if (files.length && onUpload) onUpload(files);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-darkblue relative">
      {/* Centered card */}
      <Card className="w-full max-w-2xl p-2">
        <CardContent className="p-8">
          {/* Upload area */}
          <div
            onClick={handleBrowse}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              if (e.dataTransfer.files.length) {
                handleFiles(e.dataTransfer.files);
              }
            }}
            className="cursor-pointer rounded-2xl border-2 border-dashed border-white/40 p-12 flex flex-col items-center justify-center text-center hover:border-blue-400/70 hover:bg-white/5 transition-all duration-300"
          >
            <UploadCloud className="w-12 h-12 mb-4 text-white/80" />
            <p className="text-lg font-medium text-white">
              Drag & drop your files
            </p>
            <p className="text-sm text-white/70 mt-1">
              or{" "}
              <span className="text-blue-400 font-medium">browse</span> to upload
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
                  className="flex justify-between items-center p-4 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 transition"
                >
                  <p className="text-sm font-medium text-white truncate">
                    {f.name}
                  </p>
                  <button
                    onClick={() => removeFile(idx)}
                    className="text-white/60 hover:text-red-400 transition"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Actions inside card */}
          {files.length > 0 && (
            <div className="mt-8 flex justify-end gap-3">
              <Button
                variant="outline"
                className="bg-transparent text-white border border-white/30 hover:bg-white/10 transition"
                onClick={() => setFiles([])}
              >
                Clear
              </Button>
              <Button
                className="bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg transition"
                onClick={handleUpload}
              >
                Upload
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Floating Next button */}
      <Button
        className="fixed bottom-6 right-6 bg-[#253047] text-white hover:bg-blue-900 rounded-full px-6 py-3 shadow-lg mr-3"
        onClick={() => navigate("/dashboard/dashboard/preview")}
      >
        Next
      </Button>
    </div>
  );
}
