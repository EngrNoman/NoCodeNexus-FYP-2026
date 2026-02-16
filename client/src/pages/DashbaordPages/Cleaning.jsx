import React, { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import DataTypeSidebar from "../../components/cleaning/DataTypeSidebar";
import DataTable from "../../components/cleaning/DataTable";
import OperationPopup from "../../components/cleaning/OperationPopup";

const Cleaning = () => {
  const { fileId } = useParams();
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState("");
  const [selectedOp, setSelectedOp] = useState("");
  const [selectedColumn, setSelectedColumn] = useState("");
  const [selectAll, setSelectAll] = useState(false);
  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [dtypeApplied, setDtypeApplied] = useState(false);

  const dataTypes = ["date", "int", "float", "categorical", "boolean"];

  const operationsByType = {
    date: {
      date_formatting: [
        "YYYY-MM-DD",
        "DD-MM-YYYY",
        "MM-DD-YYYY",
        "DD/MM/YYYY",
        "MM/DD/YYYY",
        "YYYY/MM/DD",
        "Month DD, YYYY"
      ],
      missing_handling: [
        "forward_fill",
        "backward_fill",
        "fill_median",
        "fill_mean",
        "fill_mode",
        "fill_custom"
      ],
      invalid_fixing: [
        "replace_nat",
        "replace_custom",
        "replace_previous_valid"
      ],
      remove_duplicates: []
    },

    int: {
      fill_missing: ["mean", "median", "mode", "forward_fill", "backward_fill", "custom"],
      remove_outliers: [
        "remove_rows",
        "replace_median",
        "replace_mean",
        "replace_custom",
      ],
      fix_invalid: ["neg_to_zero", "replace_custom", "remove_rows"],
      round: ["integer"],
      remove_duplicates: [],
    },

    float: {
      fill_missing: ["mean", "median", "mode", "forward_fill", "backward_fill", "custom"],
      remove_outliers: [
        "remove_rows",
        "replace_median",
        "replace_mean",
        "replace_custom",
      ],
      fix_invalid: ["neg_to_zero", "replace_custom", "remove_rows"],
      round: ["decimals"],
      remove_duplicates: [],
    },

    categorical: {
      fill_missing: ["mode", "forward_fill", "backward_fill", "custom"],
      standardize_text: ["lowercase", "uppercase", "title_case", "trim", "replace_typos"],
      fix_invalid: ["replace_with_unknown", "remove_rows", "replace_custom"],
      remove_duplicates: [],
    },

    boolean: {
      fill_missing: ["fill_true", "fill_false", "fill_mode"],
      fix_invalid: [
        "convert_yes_no",
        "convert_true_false",
        "convert_1_0",
      ],
      standardize: ["to_true_false", "to_1_0", "to_yes_no"],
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

      const responseData = res.data?.data || res.data;
      const status = responseData?.data?.status || responseData?.status;
      const successColumns = responseData?.data?.success_columns || responseData?.success_columns || [];
      const failedColumns = responseData?.data?.failed_columns || responseData?.failed_columns || [];

      if (status === "partial_failure" || failedColumns.length > 0) {
        failedColumns.forEach(failObj => {
          const columnName = Object.keys(failObj)[0];
          const errorMsg = failObj[columnName];
          toast.error(`${columnName}: ${errorMsg}`, {
            style: {
              background: "#ef4444",
              color: "#ffffff",
            },
            autoClose: 5000,
          });
        });

        if (successColumns.length > 0) {
          successColumns.forEach(successObj => {
            toast.success(`${successObj.column} → ${successObj.applied_type}`, {
              style: {
                background: "#22c55e",
                color: "#ffffff",
              },
              autoClose: 3000,
            });
          });
        }
      } else if (status === "updated" || successColumns.length > 0) {
        const message = responseData?.message || "Datatype updated successfully";
        toast.success(message, {
          style: {
            background: "#22c55e",
            color: "#ffffff",
          },
        });
        setDtypeApplied(true);
      } else {
        toast.success("Datatype updated successfully!", {
          style: {
            background: "#22c55e",
            color: "#ffffff",
          },
        });
        setDtypeApplied(true);
      }

      await fetchPreviewData();
    } catch (error) {
      console.error("Error updating data type:", error);
      const errorMsg = error?.response?.data?.message || error?.response?.data?.data?.message || "Failed to update datatype.";
      toast.error(errorMsg, {
        style: {
          background: "#ef4444",
          color: "#ffffff",
        },
      });
    }
  };

  const handleSelectType = (type) => {
    setSelectedType(type);
    setSelectedOp("");
    setShowDropdown(false);
    setShowPopup(false);
    setDtypeApplied(false);
  };

  const handleOperationClick = (op) => {
    setSelectedOp(op);
    
    // Check if this is a whole table operation
    const wholeTableOps = [
      "drop_duplicates",
      "remove_constant_columns",
      "strip_text",
      "rename_columns",
      "data_type_conversion"
    ];
    
    if (selectAll && wholeTableOps.includes(op)) {
      // Directly handle whole table operations
      handleWholeTableOperation(op);
    } else {
      // Show popup for column-based operations
      setShowPopup(true);
    }
    
    setDtypeApplied(false);
  };

  // Handle whole table operations
  const handleWholeTableOperation = async (operation) => {
    if (!fileId) {
      toast.error("Missing file ID.");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      
      const body = {
        file_id: fileId,
        operation: operation
      };

      console.log("Sending whole table operation →", body);

      const res = await axios.post(
        "http://localhost:5000/api/data-cleaning/complete-data-clean",
        body,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );

      console.log("✔ Whole Table Operation Response:", res.data);

      // Check if response has success: false
      if (res.data.success === false) {
        const errorMessage = res.data?.message || "Operation failed";
        toast.error(errorMessage, {
          style: {
            background: "#ef4444",
            color: "#ffffff",
          },
          autoClose: 5000,
        });
        await fetchPreviewData();
        return;
      }

      // Handle nested response structure
      const responseData = res.data?.data || res.data;
      const message = responseData?.message || res.data?.message || `${operation.replace(/_/g, " ")} applied successfully!`;
      
      toast.success(message, {
        style: {
          background: "#22c55e",
          color: "#ffffff",
        },
      });

      await fetchPreviewData();

    } catch (err) {
      console.error("❌ Error applying whole table operation:", err);
      const errorMessage = err?.response?.data?.message || err?.response?.data?.data?.message || "Failed to apply operation.";
      
      toast.error(errorMessage, {
        style: {
          background: "#ef4444",
          color: "#ffffff",
        },
      });
    }
  };

  const handleApplyOperation = async (payload) => {
    if (!fileId) {
      toast.error("Missing file ID.");
      return;
    }

    let endpoint = "";
    let url = "";
    
    if (payload.operation === "date_formatting") {
      url = "http://localhost:5000/api/data-cleaning/update-date-format";
    } else {
      if (selectedType === "date") endpoint = "date";
      if (selectedType === "int") endpoint = "int";
      if (selectedType === "float") endpoint = "float";
      if (selectedType === "categorical") endpoint = "categorical";
      if (selectedType === "boolean") endpoint = "boolean";
      url = `http://localhost:5000/api/data-cleaning/${endpoint}`;
    }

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
        payload.sub_operation === "replace_custom" ||
        payload.sub_operation === "fill_custom"
      ) {
        params.custom_value = payload.extra_value;
      }
    }

    if (payload.operation === "date_formatting") {
      params.date_format = payload.sub_operation;
    }

    let body;
    if (payload.operation === "date_formatting") {
      body = {
        file_id: fileId,
        column_types: [
          {
            column: selectedColumn,
            format: payload.sub_operation
          }
        ]
      };
    } else {
      body = {
        file_id: fileId,
        column_name: selectedColumn,
        operation: payload.operation,
        sub_operation: payload.sub_operation,
        params: params
      };
    }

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

      if (res.data.success === false) {
        const errorMessage = res.data?.message || "Operation failed";
        toast.error(errorMessage, {
          style: {
            background: "#ef4444",
            color: "#ffffff",
          },
          autoClose: 5000,
        });
        await fetchPreviewData();
        return;
      }

      const responseData = res.data?.data || res.data;
      const status = responseData?.data?.status || responseData?.status;
      const successColumns = responseData?.data?.success_columns || responseData?.success_columns || [];
      const failedColumns = responseData?.data?.failed_columns || responseData?.failed_columns || [];
      
      const innerMessage = responseData?.message;

      if (status === "partial_failure" || failedColumns.length > 0) {
        failedColumns.forEach(failObj => {
          const columnName = Object.keys(failObj)[0];
          const errorMsg = failObj[columnName];
          toast.error(errorMsg, {
            style: {
              background: "#ef4444",
              color: "#ffffff",
            },
            autoClose: 5000,
          });
        });

        if (successColumns.length > 0) {
          successColumns.forEach(successObj => {
            const successMsg = successObj.applied_format 
              ? `${successObj.column} → ${successObj.applied_format}`
              : `${successObj.column} operation applied successfully`;
            toast.success(successMsg, {
              style: {
                background: "#22c55e",
                color: "#ffffff",
              },
              autoClose: 3000,
            });
          });
        }
      } else if (status === "updated" || successColumns.length > 0) {
        const message = innerMessage || res?.data?.message || "Operation applied successfully!";
        toast.success(message, {
          style: {
            background: "#22c55e",
            color: "#ffffff",
          },
        });
      } else {
        const message = innerMessage || res?.data?.message || "Operation applied successfully!";
        toast.success(message, {
          style: {
            background: "#22c55e",
            color: "#ffffff",
          },
        });
      }

      await fetchPreviewData();

    } catch (err) {
      console.error("❌ Error applying operation:", err);

      const errorData = err?.response?.data?.data;
      const errorMessage = errorData?.message || err?.response?.data?.message || "Failed to apply operation.";
      
      toast.error(errorMessage, {
        style: {
          background: "#ef4444",
          color: "#ffffff",
        },
      });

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
    if (type === "int") return "Integer";
    if (type === "float") return "Float";
    if (type === "categorical") return "Categorical";
    if (type === "boolean") return "Boolean";
    if (type === "date") return "Date";
    return type;
  };

  return (
    <div className="flex h-screen bg-white text-gray-900">
      <DataTypeSidebar
        selectedType={selectedType}
        selectedOp={selectedOp}
        setSelectedOp={handleOperationClick}
        selectAll={selectAll}
      />

      <div className="flex-1 p-6 overflow-auto relative">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Data Cleaning</h1>

          {/* Hide dropdown when selectAll is true */}
          {!selectAll && (
            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 transition px-4 py-2 rounded-lg text-sm font-semibold text-white"
              >
                {selectedType
                  ? `Type: ${labelForType(selectedType)}`
                  : "Select Data Type"}
                <ChevronDown size={16} className="text-white" />
              </button>

              {showDropdown && (
                <div className="absolute right-0 mt-2 w-44 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
                  {dataTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => handleSelectType(type)}
                      className={`w-full text-left px-4 py-2 text-sm capitalize transition 
                        ${selectedType === type
                          ? "bg-orange-500 text-white"
                          : "text-gray-700 hover:bg-orange-50"}`}
                    >
                      {labelForType(type)}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Hide selection info panel when selectAll is true */}
        {!selectAll && (selectedType || selectedColumn || selectedOp) && (
          <div
            className={`p-4 border rounded-md mb-5 shadow-sm
              ${dtypeApplied
                ? "opacity-50 cursor-not-allowed bg-gray-100 border-gray-300"
                : "bg-white border-gray-200"
              }`}
          >
            {selectedColumn && (
              <p className="text-sm text-gray-600">
                Selected Column:{" "}
                <span className="font-medium text-gray-900">{selectedColumn}</span>
              </p>
            )}

            {selectedType && (
              <p className="text-sm text-gray-600">
                Data Type:{" "}
                <span className="font-medium text-gray-900">
                  {labelForType(selectedType)}
                </span>
              </p>
            )}

            {selectedOp && (
              <p className="text-sm text-gray-600">
                Operation:{" "}
                <span className="font-medium text-gray-900">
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
                      : "border-gray-200 bg-transparent text-gray-900 hover:bg-orange-50 hover:text-orange-600"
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
            setDtypeApplied(false);
          }}
          setSelectedType={setSelectedType}
          setSelectedOp={setSelectedOp}
          selectAll={selectAll}
          setSelectAll={setSelectAll}
        />
      </div>

      <button
        onClick={() => navigate(`/dashboard/feature-engineering/${fileId}`)}
        className="
          fixed bottom-6 right-6
          px-5 py-3
          rounded-lg
          bg-orange-500
          text-white
          text-sm font-semibold
          shadow-md
          hover:bg-orange-600
          transition
        "
      >
        Add Feature Engineering →
      </button>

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