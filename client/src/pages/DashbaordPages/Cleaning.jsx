import React, { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import DataTypeSidebar from "../../components/cleaning/DataTypeSidebar";
import DataTable from "../../components/cleaning/DataTable";
import OperationPopup from "../../components/cleaning/OperationPopup";
import AISuggestion from "../../components/AISuggestion";

const Cleaning = () => {
  const { fileId } = useParams();
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState("");
  const [selectedOp, setSelectedOp] = useState("");
  const [selectedColumn, setSelectedColumn] = useState("");
  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  // ⭐ Disable state
  const [dtypeApplied, setDtypeApplied] = useState(false);

  const dataTypes = ["date", "numeric", "categorical", "boolean"];

  const operationsByType = {
    date: {
      date_formatting: ["select_format"],
      missing_handling: ["fill_median"],
    },

    numeric: {
      fill_missing: ["mean", "median", "mode", "custom"],
      remove_outliers: [
        "remove_rows",
        "replace_median",
        "replace_mean",
        "replace_custom",
      ],
      fix_invalid: ["neg_to_zero"],
      round: ["integer", "decimals"],
      remove_duplicates: [],
    },

    categorical: {
      fill_missing: ["mode", "custom"],
      standardize_text: ["lowercase", "trim", "replace_typos"],
      fix_invalid: ["replace_with_unknown", "remove_rows"],
      remove_duplicates: [],
    },

    boolean: {
      fill_missing: ["fill_true", "fill_false"],
      fix_invalid: [
        "convert_yes_no",
        "convert_true_false",
        "convert_1_0",
      ],
      remove_duplicates: [],
    },
  };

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

      if (res.data && Array.isArray(res.data)) {
        setTableData(res.data);
      } else if (res.data?.preview) {
        setTableData(res.data.preview);
      } else {
        setTableData([]);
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

  const handleUpdateDtype = async () => {
    if (!fileId || !selectedType) return;
    try {
      const token = localStorage.getItem("token");

      const columnTypes = selectedColumn
        ? [{ column: selectedColumn, dtype: selectedType }]
        : Object.keys(tableData[0] || {}).map((col) => ({
            column: col,
            dtype: selectedType,
          }));

      const res = await axios.post(
        "http://localhost:5000/api/data-cleaning/update-dtype",
        { file_id: fileId, column_types: columnTypes },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );

      console.log("Update Response:", res.data);
      alert("Datatype updated successfully!");

      // ⭐ Disable apply button — keep values
      setDtypeApplied(true);

      await fetchPreviewData();
    } catch (error) {
      console.error("Error updating data type:", error);
      alert("Failed to update datatype.");
    }
  };

  const handleSelectType = (type) => {
    setSelectedType(type);
    setSelectedOp("");
    setShowDropdown(false);
    setShowPopup(false);
    setDtypeApplied(false); // enable if changed manually
  };

  const handleOperationClick = (op) => {
    setSelectedOp(op);
    setShowPopup(true);
    setDtypeApplied(false);
  };

const handleApplyOperation = async (payload) => {
  if (!fileId) {
    toast.error("Missing file ID.");
    return;
  }

  let endpoint = "";
  if (selectedType === "date") endpoint = "date";
  if (selectedType === "numeric") endpoint = "numeric";
  if (selectedType === "categorical") endpoint = "categorical";
  if (selectedType === "boolean") endpoint = "boolean";

  const url = `http://localhost:5000/api/data-cleaning/${endpoint}`;

  const params = {};

  if (payload.extra_value) {
    if (payload.sub_operation === "replace_typos") {
      try {
        params.typo_map = JSON.parse(payload.extra_value);
      } catch {
        toast.error("Invalid JSON format for typo map.");
        return;
      }
    } else if (payload.sub_operation === "replace_with_unknown") {
      params.valid_values = payload.extra_value.split(",").map(v => v.trim());
    } else if (payload.sub_operation === "decimals") {
      params.decimals = Number(payload.extra_value);
    } else if (
      payload.sub_operation === "custom" ||
      payload.sub_operation === "replace_custom"
    ) {
      params.custom_value = payload.extra_value;
    }
  }

  const body = {
    file_id: fileId,
    column_name: selectedColumn,
    operation: payload.operation,
    sub_operation: payload.sub_operation,
    params: params
  };

  console.log("Sending payload →", body);

  try {
    const token = localStorage.getItem("token");

    const res = await axios.post(url, body, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      withCredentials: true,
    });

    console.log("✔ Applied Operation Response:", res.data);

    // ⭐ SUCCESS TOAST
    toast.success(res?.data?.message || "Operation applied successfully!",{
      style: {
    background: "#4b4a48", // your custom dark color
    color: "#ffffff",      // text color (white for contrast)
  },
    });

    await fetchPreviewData();

  } catch (err) {
    console.error("❌ Error applying operation:", err);

    // ⭐ ERROR TOAST
    toast.error(
      err?.response?.data?.message || "Failed to apply operation."
    );

  } finally {
    setShowPopup(false);
  }
};



  const currentSubOps =
    (selectedType &&
      selectedOp &&
      operationsByType[selectedType] &&
      operationsByType[selectedType][selectedOp]) ||
    [];

  const labelForType = (type) => {
    if (type === "numeric") return "Numeric";
    if (type === "categorical") return "Categorical";
    if (type === "boolean") return "Boolean";
    if (type === "date") return "Date";
    return type;
  };

  return (
    <div className="flex h-screen bg-lightBg text-primary">
      <DataTypeSidebar
        selectedType={selectedType}
        selectedOp={selectedOp}
        setSelectedOp={handleOperationClick}
      />

      <div className="flex-1 p-6 overflow-auto relative">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Data Cleaning</h1>

          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center gap-2 bg-primary hover:bg-primaryHover transition px-4 py-2 rounded-lg text-sm font-semibold text-lightBg"
            >
              {selectedType
                ? `Type: ${labelForType(selectedType)}`
                : "Select Data Type"}
              <ChevronDown size={16} />
            </button>

            {showDropdown && (
              <div className="absolute right-0 mt-2 w-44 bg-lightBg border border-borderLight rounded-lg shadow-lg z-20">
                {dataTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => handleSelectType(type)}
                    className={`w-full text-left px-4 py-2 text-sm capitalize transition 
                      ${selectedType === type
                        ? "bg-primary text-lightBg"
                        : "text-primaryHover hover:bg-primary/10"}`}
                  >
                    {labelForType(type)}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Info Bar */}
        {(selectedType || selectedColumn || selectedOp) && (
          <div
            className={`p-4 border rounded-md mb-5 shadow-sm
              ${dtypeApplied ? "opacity-50 cursor-not-allowed" : "bg-lightBg border-borderLight"}
            `}
          >
            {selectedColumn && (
              <p className="text-sm text-primaryHover">
                Selected Column:{" "}
                <span className="font-medium text-primary">
                  {selectedColumn}
                </span>
              </p>
            )}

            {selectedType && (
              <p className="text-sm text-primaryHover">
                Data Type:{" "}
                <span className="font-medium text-primary">
                  {labelForType(selectedType)}
                </span>
              </p>
            )}

            {selectedOp && (
              <p className="text-sm text-primaryHover">
                Operation:{" "}
                <span className="font-medium text-primary">
                  {selectedOp.replace(/_/g, " ")}
                </span>
              </p>
            )}

            {selectedType && (
              <button
                onClick={handleUpdateDtype}
                disabled={dtypeApplied}
                className={`mt-3 px-4 py-2 border rounded-md text-sm font-semibold transition
                  ${
                    dtypeApplied
                      ? "bg-gray-200 text-gray-400 border-gray-300 cursor-not-allowed"
                      : "border-borderLight bg-transparent text-primary hover:bg-primary hover:text-lightBg"
                  }
                `}
              >
                Apply Data Type
              </button>
            )}
          </div>
        )}

        <DataTable
          tableData={tableData}
          loading={loading}
          error={error}
          selectedColumn={selectedColumn}
          setSelectedColumn={(col) => {
            setSelectedColumn(col);
            setDtypeApplied(false); // re-enable when user selects new column
          }}
          setSelectedType={setSelectedType}
          setSelectedOp={setSelectedOp}
        />
      </div>

      {/* Feature Engineering Button */}
     <button
  onClick={() => navigate(`/dashboard/feature-engineering/${fileId}`)}
  className="
    fixed bottom-6 right-6
    px-5 py-3
    rounded-lg
    bg-primary
    text-lightBg
    text-sm font-semibold
    shadow-md
    hover:bg-primaryHover
    transition
  "
>
  Add Feature Engineering →
</button>

 <AISuggestion
      fileId={fileId}
      baseUrl="http://localhost:5000/api"
    />
      {showPopup && (
        <OperationPopup
          selectedOp={selectedOp}
          selectedType={selectedType}
          subOps={currentSubOps}
          onClose={() => setShowPopup(false)}
          onApply={handleApplyOperation}
        />
      )}
    </div>
  );
};

export default Cleaning;