import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { ChevronDown, Info,Download } from "lucide-react";
import AISuggestion from "../../components/AISuggestion";

const PCA = () => {
  const { fileId } = useParams();
  const navigate = useNavigate();

  const [tableData, setTableData] = useState([]);
  const [numericColumns, setNumericColumns] = useState([]);
  const [selectedColumns, setSelectedColumns] = useState([]);
  const [loading, setLoading] = useState(false);
  const [applying, setApplying] = useState(false);
  const [error, setError] = useState("");

  // PCA Options
  const [pcaMethod, setPcaMethod] = useState("n_components"); // "n_components" | "variance" | "all"
  const [nComponents, setNComponents] = useState(2);
  const [varianceThreshold, setVarianceThreshold] = useState(0.95);

  const [showMethodDropdown, setShowMethodDropdown] = useState(false);

  // Fetch preview data and detect numeric columns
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

      let data = [];
      if (res.data && Array.isArray(res.data)) {
        data = res.data;
      } else if (res.data?.preview) {
        data = res.data.preview;
      }

      setTableData(data);

      // Extract numeric columns only
      if (data.length > 0) {
        const columns = Object.keys(data[0]);
        const numeric = columns.filter((col) => {
          const value = data[0][col];
          return !isNaN(value) && value !== null && value !== "";
        });
        setNumericColumns(numeric);
      }
    } catch (err) {
      console.error("Error fetching preview data:", err);
      setError("Failed to fetch preview data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPreviewData();
  }, [fileId]);

  // Toggle column selection
  const toggleColumnSelection = (column) => {
    setSelectedColumns((prev) =>
      prev.includes(column)
        ? prev.filter((col) => col !== column)
        : [...prev, column]
    );
  };

  // Select/Deselect all columns
  const handleSelectAll = () => {
    if (selectedColumns.length === numericColumns.length) {
      setSelectedColumns([]);
    } else {
      setSelectedColumns([...numericColumns]);
    }
  };

  // Apply PCA
  const handleApplyPCA = async () => {
    if (!fileId) {
      toast.error("Missing file ID.");
      return;
    }

    if (selectedColumns.length === 0) {
      toast.error("Please select at least one numeric column.");
      return;
    }

    if (selectedColumns.length < 2) {
      toast.error("PCA requires at least 2 columns.");
      return;
    }

    // Build request body
    const body = {
      file_id: fileId,
      columns: selectedColumns,
    };

    if (pcaMethod === "n_components") {
      if (nComponents < 1 || nComponents > selectedColumns.length) {
        toast.error(
          `Number of components must be between 1 and ${selectedColumns.length}`
        );
        return;
      }
      body.n_components = nComponents;
    } else if (pcaMethod === "variance") {
      if (varianceThreshold <= 0 || varianceThreshold > 1) {
        toast.error("Variance threshold must be between 0 and 1");
        return;
      }
      body.variance_threshold = varianceThreshold;
    }
    // If "all", don't add any component specification

    console.log("Sending PCA payload →", body);

    try {
      setApplying(true);
      const token = localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/api/ml/pca",
        body,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );

      console.log("✔ PCA Response:", res.data);

      // Show success with summary
      const summary = res.data.summary;
      toast.success(
        `PCA applied successfully! ${summary.pca_components_added} components added.`,
        {
          style: {
            background: "#4b4a48",
            color: "#ffffff",
          },
          autoClose: 7000,
        }
      );

      // Optionally show explained variance
      if (summary.explained_variance_ratio) {
        const variance = summary.explained_variance_ratio
          .map((v, i) => `PC${i + 1}: ${(v * 100).toFixed(2)}%`)
          .join(", ");
        console.log("Explained Variance:", variance);
      }

      // Refresh data
      await fetchPreviewData();

      // Reset selections
      setSelectedColumns([]);
    } catch (err) {
      console.error("❌ Error applying PCA:", err);
      toast.error(
        err?.response?.data?.message || "Failed to apply PCA."
      );
    } finally {
      setApplying(false);
    }
  };

  const methodLabels = {
    n_components: "Specify Components",
    variance: "Variance Threshold",
    all: "All Components",
  };

  // Safety guard
  if (!fileId) {
    return (
      <div className="flex items-center justify-center h-screen bg-lightBg">
        <p className="text-red-500 font-semibold">File ID missing in URL</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-lightBg text-primary p-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              Principal Component Analysis (PCA)
            </h1>
            <p className="text-sm text-primaryHover">
              Reduce dimensionality by selecting numeric columns
            </p>
          </div>

          <button
            onClick={() => navigate(`/dashboard/feature-engineering/${fileId}`)}
            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-primary rounded-lg text-sm font-semibold transition"
          >
            ← Back to Feature Engineering
          </button>
          <button
              onClick={() => navigate(`/dashboard/download/${fileId}`)}
              className="px-4 py-2 bg-primary hover:bg-primaryHover text-lightBg rounded-lg text-sm font-semibold flex items-center gap-2"
            >
              <Download size={16} />
              Download Data
            </button>
        </div>

        {/* Info Card */}
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start gap-3">
          <Info className="text-red-700 mt-0.5" size={20} />
          <div className="text-sm text-red-800">
            <p className="font-semibold mb-1">How PCA Works:</p>
            <p>
              Select at least 2 numeric columns. PCA will create new features
              (principal components) that capture the most variance in your
              data. This helps reduce dimensions while preserving information.
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Column Selection */}
          <div className="lg:col-span-2 bg-white border border-borderLight rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">
                Select Numeric Columns ({selectedColumns.length} selected)
              </h2>
              <button
                onClick={handleSelectAll}
                className="text-sm text-primary hover:text-primaryHover underline font-medium"
              >
                {selectedColumns.length === numericColumns.length
                  ? "Deselect All"
                  : "Select All"}
              </button>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
              </div>
            ) : error ? (
              <div className="text-red-500 text-center py-12">{error}</div>
            ) : numericColumns.length === 0 ? (
              <div className="text-center py-12 text-primaryHover">
                <p>No numeric columns found in this dataset.</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {numericColumns.map((column) => (
                  <button
                    key={column}
                    onClick={() => toggleColumnSelection(column)}
                    className={`px-4 py-3 rounded-lg border-2 text-sm font-medium transition ${
                      selectedColumns.includes(column)
                        ? "bg-primary text-lightBg border-primary"
                        : "bg-white text-primary border-borderLight hover:border-primary"
                    }`}
                  >
                    {column}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: PCA Options */}
          <div className="bg-white border border-borderLight rounded-lg p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4">PCA Options</h2>

            {/* Method Selection */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-primaryHover mb-2">
                Component Selection Method
              </label>
              <div className="relative">
                <button
                  onClick={() => setShowMethodDropdown(!showMethodDropdown)}
                  className="w-full flex items-center justify-between px-4 py-2 border border-borderLight rounded-lg text-sm font-medium hover:border-primary transition"
                >
                  {methodLabels[pcaMethod]}
                  <ChevronDown size={16} />
                </button>

                {showMethodDropdown && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-borderLight rounded-lg shadow-lg z-20">
                    {Object.keys(methodLabels).map((method) => (
                      <button
                        key={method}
                        onClick={() => {
                          setPcaMethod(method);
                          setShowMethodDropdown(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-sm transition ${
                          pcaMethod === method
                            ? "bg-primary text-lightBg"
                            : "hover:bg-primary/10"
                        }`}
                      >
                        {methodLabels[method]}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* N Components Input */}
            {pcaMethod === "n_components" && (
              <div className="mb-4">
                <label className="block text-sm font-medium text-primaryHover mb-2">
                  Number of Components
                </label>
                <input
                  type="number"
                  min="1"
                  max={selectedColumns.length || 10}
                  value={nComponents}
                  onChange={(e) => setNComponents(parseInt(e.target.value))}
                  className="w-full px-4 py-2 border border-borderLight rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <p className="text-xs text-primaryHover mt-1">
                  Max: {selectedColumns.length || "N"} (selected columns)
                </p>
              </div>
            )}

            {/* Variance Threshold Input */}
            {pcaMethod === "variance" && (
              <div className="mb-4">
                <label className="block text-sm font-medium text-primaryHover mb-2">
                  Variance Threshold (0-1)
                </label>
                <input
                  type="number"
                  min="0.01"
                  max="1"
                  step="0.05"
                  value={varianceThreshold}
                  onChange={(e) =>
                    setVarianceThreshold(parseFloat(e.target.value))
                  }
                  className="w-full px-4 py-2 border border-borderLight rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <p className="text-xs text-primaryHover mt-1">
                  e.g., 0.95 = Keep 95% of variance
                </p>
              </div>
            )}

            {/* All Components Info */}
            {pcaMethod === "all" && (
              <div className="mb-4 p-3 bg-gray-50 border border-gray-200 rounded-lg">
                <p className="text-xs text-primaryHover">
                  All possible components will be generated (equal to the
                  number of selected columns).
                </p>
              </div>
            )}

            {/* Apply Button */}
            <button
              onClick={handleApplyPCA}
              disabled={applying || selectedColumns.length < 2}
              className={`w-full py-3 rounded-lg font-semibold transition ${
                applying || selectedColumns.length < 2
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-primary hover:bg-primaryHover text-lightBg"
              }`}
            >
              {applying ? "Applying PCA..." : "Apply PCA"}
            </button>

            {selectedColumns.length > 0 && selectedColumns.length < 2 && (
              <p className="text-xs text-red-500 mt-2 text-center">
                Select at least 2 columns to apply PCA
              </p>
            )}
          </div>
        </div>

        {/* Preview Table */}
        {tableData.length > 0 && (
          <div className="mt-6 bg-white border border-borderLight rounded-lg p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Data Preview</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    {Object.keys(tableData[0]).map((col) => (
                      <th
                        key={col}
                        className="px-4 py-2 text-left text-xs font-semibold text-primaryHover border-b border-borderLight"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tableData.slice(0, 5).map((row, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      {Object.values(row).map((val, i) => (
                        <td
                          key={i}
                          className="px-4 py-2 text-sm text-primary border-b border-borderLight"
                        >
                          {val}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              {tableData.length > 5 && (
                <p className="text-xs text-primaryHover mt-2 text-center">
                  Showing 5 of {tableData.length} rows
                </p>
              )}
            </div>
          </div>
        )}
      </div>
       <AISuggestion
    fileId={fileId}
    baseUrl="http://localhost:5000/api"
  />
    </div>
    
  );
};

export default PCA;