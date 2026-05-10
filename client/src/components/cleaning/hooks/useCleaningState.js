import { useState } from "react";

export const operationsByType = {
  date: {
    date_formatting: [
      "YYYY-MM-DD", "DD-MM-YYYY", "MM-DD-YYYY",
      "DD/MM/YYYY", "MM/DD/YYYY", "YYYY/MM/DD",
    ],
    missing_handling: [
      "ffill", "bfill", "fill_median",
      "fill_mean", "fill_mode", "fill_custom",
    ],
    invalid_fixing: ["replace_nat", "replace_custom", "replace_previous_valid"],
    remove_duplicates: [],
  },
  int: {
    fill_missing: ["mean", "median", "mode", "ffill", "bfill", "custom"],
    remove_outliers: ["remove_rows", "replace_median", "replace_mean", "replace_custom"],
    fix_invalid: ["neg_to_zero", "replace_custom", "remove_rows"],
    round: ["integer"],
    remove_duplicates: [],
  },
  float: {
    fill_missing: ["mean", "median", "mode", "ffill", "bfill", "custom"],
    remove_outliers: ["remove_rows", "replace_median", "replace_mean", "replace_custom"],
    fix_invalid: ["neg_to_zero", "replace_custom", "remove_rows"],
    round: ["decimals"],
    remove_duplicates: [],
  },
  categorical: {
    fill_missing: ["mode", "ffill", "bfill", "custom"],
    standardize_text: ["lowercase", "uppercase", "title_case", "trim", "replace_typos"],
    fix_invalid: ["replace_with_unknown", "remove_rows", "replace_custom"],
    remove_duplicates: [],
  },
  boolean: {
    fill_missing: ["fill_true", "fill_false", "fill_mode"],
    fix_invalid: ["convert_yes_no", "convert_true_false", "convert_1_0"],
    standardize: ["to_true_false", "to_1_0", "to_yes_no"],
    remove_duplicates: [],
  },
};

export const WHOLE_TABLE_OPS = [
  "drop_duplicates",
  "remove_null",
];

export const labelForType = (type) => {
  const labels = { int: "Integer", float: "Float", categorical: "String", boolean: "Boolean", date: "Date" };
  return labels[type] || type;
};

export const DATA_TYPES = ["date", "int", "float", "categorical", "boolean"];

const useCleaningState = () => {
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

  const currentSubOps =
    (selectedType && selectedOp && operationsByType[selectedType]?.[selectedOp]) || [];

  return {
    selectedType, setSelectedType,
    selectedOp, setSelectedOp,
    selectedColumn, setSelectedColumn,
    selectAll, setSelectAll,
    tableData, setTableData,
    loading, setLoading,
    error, setError,
    showDropdown, setShowDropdown,
    showPopup, setShowPopup,
    dtypeApplied, setDtypeApplied,
    currentSubOps,
  };
};

export default useCleaningState;