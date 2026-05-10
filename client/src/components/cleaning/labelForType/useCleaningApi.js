import axios from "axios";
import { toast } from "react-toastify";

const BASE_URL = "http://localhost:5000/api";

const getToken = () => localStorage.getItem("token");
const authHeaders = () => ({
  Authorization: `Bearer ${getToken()}`,
  "Content-Type": "application/json",
});

const toastSuccess = (msg) =>
  toast.success(msg, { style: { background: "#22c55e", color: "#ffffff" }, autoClose: 3000 });

const toastError = (msg) =>
  toast.error(msg, { style: { background: "#ef4444", color: "#ffffff" }, autoClose: 5000 });

const logResponse = (label, data) => {
  console.group(`✅ API Response — ${label}`);
  console.log(data);
  console.groupEnd();
};

const logError = (label, err) => {
  console.group(`❌ API Error — ${label}`);
  console.error(err?.response?.data || err.message || err);
  console.groupEnd();
};

// ─── Exact structure from your API:
// res.data = {
//   message: "Datatype updated successfully",   ← misleading, ignore
//   data: {
//     message: "Cannot convert column...",       ← REAL error message
//     data: {
//       status: "partial_failure",
//       failed_columns: [{ round_number: "Cannot convert..." }],
//       success_columns: []
//     }
//   }
// }
const resolveResponse = (resData) => {
  const L1 = resData?.data;          // res.data.data
  const L2 = L1?.data;              // res.data.data.data

  const status         = L2?.status          ?? L1?.status;
  const successColumns = L2?.success_columns ?? L1?.success_columns ?? [];
  const failedColumns  = L2?.failed_columns  ?? L1?.failed_columns  ?? [];
  // Real message is at L1.message — NOT resData.message (that one is always "success")
  const message        = L2?.message ?? L1?.message ?? resData?.message;

  console.log("🔍 resolveResponse →", { status, message, failedColumns, successColumns });

  return { status, successColumns, failedColumns, message };
};

// ─── Dtype mapping ────────────────────────────────────────────────
// "categorical" is replaced by "str" as the actual dtype value sent to the API
const DTYPE_VALUE_MAP = {
  categorical: "str",   // ⭐ send "str" instead of "categorical"
  int:         "int",
  float:       "float",
  boolean:     "boolean",
  date:        "date",
};

// ─── Hook ────────────────────────────────────────────────────────
const useCleaningApi = ({
  fileId,
  tableData,
  selectedType,
  selectedColumn,
  setTableData,
  setLoading,
  setError,
  setDtypeApplied,
}) => {
  // ── Preview Data ───
  const fetchPreviewData = async () => {
    if (!fileId) return;
    try {
      setLoading(true);
      setError("");
      const res = await axios.get(`${BASE_URL}/files/preview/${fileId}`, {
        headers: { Authorization: `Bearer ${getToken()}` },
        withCredentials: true,
      });
      logResponse("fetchPreviewData", res.data);

      if (Array.isArray(res.data)) {
        setTableData(res.data);
      } else if (res.data?.preview) {
        setTableData(res.data.preview);
      } else {
        setTableData([]);
      }
    } catch (err) {
      logError("fetchPreviewData", err);
      setError("Failed to fetch preview data.");
    } finally {
      setLoading(false);
    }
  };

  // ── Update Dtype ───
  const handleUpdateDtype = async (nullFillValue = null) => {
    if (!fileId || !selectedType) return;
    try {
      // ⭐ Map selectedType to actual API dtype value
      const resolvedDtype = DTYPE_VALUE_MAP[selectedType] ?? selectedType;

      const columnTypes = selectedColumn
        ? [{ column: selectedColumn, dtype: resolvedDtype }]
        : Object.keys(tableData[0] || {}).map((col) => ({
            column: col,
            dtype: resolvedDtype,
          }));

      // ⭐ If converting to int and a null fill value is provided, attach it
      // This handles float → int conversion where nulls must be filled first
      const body = { file_id: fileId, column_types: columnTypes };
      if (
        (selectedType === "int") &&
        nullFillValue !== null &&
        nullFillValue !== ""
      ) {
        body.null_fill_value = nullFillValue; // e.g. 0, or whatever user provides
      }

      console.log("📤 handleUpdateDtype →", body);

      const res = await axios.post(`${BASE_URL}/data-cleaning/update-dtype`, body, {
        headers: authHeaders(),
        withCredentials: true,
      });
      logResponse("handleUpdateDtype", res.data);

      const { status, successColumns, failedColumns, message } = resolveResponse(res.data);

      if (status === "partial_failure" || failedColumns.length > 0) {
        failedColumns.forEach((failObj) => {
          const col = Object.keys(failObj)[0];
          const errMsg = failObj[col];
          console.log("🔴 failObj →", failObj, "| col →", col, "| errMsg →", errMsg);
          toastError(typeof errMsg === "string" ? errMsg : message || "Conversion failed");
        });
        successColumns.forEach((s) => toastSuccess(`${s.column} → ${s.applied_type}`));
      } else {
        toastSuccess(message || "Datatype updated successfully");
        setDtypeApplied(true);
      }

      await fetchPreviewData();
    } catch (err) {
      logError("handleUpdateDtype", err);
      const msg =
        err?.response?.data?.data?.data?.message ||
        err?.response?.data?.data?.message ||
        err?.response?.data?.message ||
        "Failed to update datatype.";
      toastError(msg);
    }
  };

  // ── Whole Table Operation ───
  const handleWholeTableOperation = async (operation) => {
    if (!fileId) { toastError("Missing file ID."); return; }
    try {
      const body = { file_id: fileId, operation };
      console.log("📤 handleWholeTableOperation →", body);

      const res = await axios.post(`${BASE_URL}/data-cleaning/complete-data-clean`, body, {
        headers: authHeaders(),
        withCredentials: true,
      });
      logResponse("handleWholeTableOperation", res.data);

      if (res.data.success === false) {
        const { message } = resolveResponse(res.data);
        toastError(message || "Operation failed");
        await fetchPreviewData();
        return;
      }

      const { message } = resolveResponse(res.data);
      toastSuccess(message || `${operation.replace(/_/g, " ")} applied!`);
      await fetchPreviewData();
    } catch (err) {
      logError("handleWholeTableOperation", err);
      const msg =
        err?.response?.data?.data?.data?.message ||
        err?.response?.data?.data?.message ||
        err?.response?.data?.message ||
        "Failed to apply operation.";
      toastError(msg);
    }
  };

  // ── Apply Column Operation ───
  const handleApplyOperation = async (payload, { onDone } = {}) => {
    if (!fileId) { toastError("Missing file ID."); return; }

    let url = "";
    if (payload.operation === "date_formatting") {
      url = `${BASE_URL}/data-cleaning/update-date-format`;
    } else {
      const endpointMap = {
        date:        "date",
        int:         "numeric",
        float:       "numeric",
        categorical: "categorical",
        boolean:     "boolean",
        str:         "categorical",   // ⭐ str also routes to categorical endpoint
      };
      url = `${BASE_URL}/data-cleaning/${endpointMap[selectedType]}`;
    }

    const params = {};
    if (payload.extra_value) {
      if (payload.sub_operation === "replace_typos") {
        try { params.typo_map = JSON.parse(payload.extra_value); }
        catch { toastError("Invalid JSON format for typo map."); return; }
      } else if (payload.sub_operation === "replace_with_unknown") {
        params.valid_values = payload.extra_value.split(",").map((v) => v.trim());
      } else if (payload.sub_operation === "decimals") {
        params.decimals = Number(payload.extra_value);
      } else if (["custom", "replace_custom", "fill_custom"].includes(payload.sub_operation)) {
        params.custom_value = payload.extra_value;
      }
    }

    const body =
      payload.operation === "date_formatting"
        ? {
            file_id: fileId,
            column_types: [{ column: selectedColumn, format: payload.sub_operation }],
          }
        : {
            file_id: fileId,
            column_name: selectedColumn,
            operation: payload.operation,
            sub_operation: payload.sub_operation,
            params,
          };

    console.log("📤 handleApplyOperation →", body);

    try {
      const res = await axios.post(url, body, { headers: authHeaders(), withCredentials: true });
      logResponse("handleApplyOperation", res.data);

      if (res.data.success === false) {
        const { message } = resolveResponse(res.data);
        toastError(message || "Operation failed");
        await fetchPreviewData();
        return;
      }

      const { status, successColumns, failedColumns, message } = resolveResponse(res.data);

      if (status === "partial_failure" || failedColumns.length > 0) {
        failedColumns.forEach((failObj) => {
          const col = Object.keys(failObj)[0];
          const errMsg = failObj[col];
          toastError(typeof errMsg === "string" ? errMsg : message || "Operation failed");
        });
        successColumns.forEach((s) => {
          const msg = s.applied_format
            ? `${s.column} → ${s.applied_format}`
            : `${s.column} applied`;
          toastSuccess(msg);
        });
      } else {
        toastSuccess(message || "Operation applied successfully!");
      }

      await fetchPreviewData();
    } catch (err) {
      logError("handleApplyOperation", err);
      const msg =
        err?.response?.data?.data?.data?.message ||
        err?.response?.data?.data?.message ||
        err?.response?.data?.message ||
        "Failed to apply operation.";
      toastError(msg);
    } finally {
      onDone?.();
    }
  };

  return { fetchPreviewData, handleUpdateDtype, handleWholeTableOperation, handleApplyOperation };
};

export default useCleaningApi;