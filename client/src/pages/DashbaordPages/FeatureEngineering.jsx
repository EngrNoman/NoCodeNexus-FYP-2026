import React, { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import DataTable from "../../components/cleaning/DataTable";
import OperationPopup from "../../components/cleaning/OperationPopup";

const FeatureEngineering = () => {
  const { fileId } = useParams();
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedOp, setSelectedOp] = useState("");
  const [selectedColumn, setSelectedColumn] = useState("");
  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const categories = [
    "generate_features",
    "transformation",
    "categorical_encoding",
    "interaction",
  ];

  const operationsByCategory = {
    generate_features: {
      generate_date_features: [
        "year",
        "month",
        "day",
        "day_of_week",
        "is_weekend",
        "select_all",
      ],
    },
    transformation: {
      standardize: [],
      normalize: [],
      sqrt: [],
      binning: ["equal_width", "equal_frequency", "custom_bins"],
    },
    categorical_encoding: {
      label_encoding: [],
      one_hot_encoding: [],
      binary_encoding: [],
    },
    interaction: {
      multiplicative_interaction: ["select_column2"],
      division_ratio: ["select_column2"],
      addition_subtraction: ["add", "subtract"],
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

  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
    setSelectedOp("");
    setShowDropdown(false);
    setShowPopup(false);
  };

  const handleOperationClick = (op) => {
    setSelectedOp(op);
    setShowPopup(true);
  };

  const handleApplyOperation = async (payload) => {
  if (!fileId) {
    toast.error("Missing file ID.");
    return;
  }

  if (!selectedColumn) {
    toast.error("Please select a column first.");
    return;
  }

  const url = `http://localhost:5000/api/ml/feature-engineering`;

  let body = {
    file_id: fileId,
    column_name: selectedColumn,
    operation: "",
    sub_operation: "",
    params: {},
  };

  // 1️⃣ Generate Features (Date Features)
  if (selectedCategory === "generate_features") {
    body.operation = "generate_features";
    body.sub_operation = "generate_date_features";

    if (payload.sub_operation === "select_all") {
      body.params = {
        features: ["year", "month", "day", "day_of_week", "is_weekend"],
      };
    } else {
      body.params = { 
        features: [payload.sub_operation] 
      };
    }
  }

  // 2️⃣ Transformation
  else if (selectedCategory === "transformation") {
    body.operation = "transformation";
    body.sub_operation = selectedOp; // Use selectedOp directly

    // Handle binning parameters
    if (selectedOp === "binning") {
      if (payload.sub_operation === "equal_width" || payload.sub_operation === "equal_frequency") {
        body.params = {
          method: payload.sub_operation,
          bins: payload.extra_value ? parseInt(payload.extra_value) : 5,
        };
      } else if (payload.sub_operation === "custom_bins") {
        try {
          body.params = {
            method: "custom",
            bins: JSON.parse(payload.extra_value || "[]"),
          };
        } catch {
          toast.error("Invalid JSON format for custom bins. Expected array like [0, 25, 50, 75, 100]");
          return;
        }
      }
    }
    // For standardize, normalize, sqrt - no additional params needed
    // These operations don't have sub_operations, so body.sub_operation = selectedOp is correct
  }

  // 3️⃣ Categorical Encoding
  else if (selectedCategory === "categorical_encoding") {
    body.operation = "categorical_encoding";
    body.sub_operation = selectedOp; // Use selectedOp directly (label_encoding, one_hot_encoding, binary_encoding)
    // No additional params needed for encoding operations
  }

  // 4️⃣ Interaction Features
  else if (selectedCategory === "interaction") {
    body.operation = "interaction";

    // Map UI operation names to backend-friendly names
    if (selectedOp === "multiplicative_interaction") {
      body.sub_operation = "multiply";
    } else if (selectedOp === "division_ratio") {
      body.sub_operation = "divide";
    } else if (selectedOp === "addition_subtraction") {
      // Use the actual sub_operation from payload (add or subtract)
      body.sub_operation = payload.sub_operation;
    }

    // All interaction operations need a second column
    if (payload.extra_value && payload.extra_value.trim()) {
      body.params = {
        column2: payload.extra_value.trim(),
      };
    } else {
      toast.error("Please provide the second column name for interaction.");
      return;
    }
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

    toast.success(
      res?.data?.message || "Feature engineering applied successfully!",
      {
        style: {
          background: "#4b4a48",
          color: "#ffffff",
        },
      }
    );

    await fetchPreviewData();
  } catch (err) {
    console.error("❌ Error applying operation:", err);

    toast.error(
      err?.response?.data?.message || "Failed to apply feature engineering."
    );
  } finally {
    setShowPopup(false);
  }
};

  const currentSubOps =
    (selectedCategory &&
      selectedOp &&
      operationsByCategory[selectedCategory] &&
      operationsByCategory[selectedCategory][selectedOp]) ||
    [];

  const labelForCategory = (cat) => {
    const labels = {
      generate_features: "Generate Features",
      transformation: "Transformation",
      categorical_encoding: "Categorical Encoding",
      interaction: "Interaction Features",
    };
    return labels[cat] || cat.replace(/_/g, " ");
  };

  const labelForOperation = (op) => {
    const labels = {
      generate_date_features: "Generate Date Features",
      standardize: "Standardize",
      normalize: "Normalize",
      sqrt: "Square Root",
      binning: "Binning",
      label_encoding: "Label Encoding",
      one_hot_encoding: "One-Hot Encoding",
      binary_encoding: "Binary Encoding",
      multiplicative_interaction: "Multiplicative Interaction",
      division_ratio: "Division / Ratio",
      addition_subtraction: "Addition / Subtraction",
    };
    return labels[op] || op.replace(/_/g, " ");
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
    <div className="flex h-screen bg-lightBg text-primary">
      {/* Sidebar */}
      <div className="w-64 bg-lightBg text-primary border-r border-borderLight shadow-lg p-4 overflow-auto">
        <h2 className="text-lg font-semibold mb-4 text-primary text-center">
          Feature Engineering
        </h2>
{/* Guidance Bar */}
<div className="mb-5 p-3 border border-borderLight rounded-md bg-accentBlue/10 text-sm text-red-500">
  <span className="font-medium text-red-600">Note:<br/></span>{" "}
  Use <span className="font-medium">Transformation & Interaction</span> for{" "}
  <span className="font-medium">numerical data</span>, and{" "}
  <span className="font-medium">Categorical Encoding</span> for{" "}
  <span className="font-medium">categorical/text data</span>.
</div>

        {!selectedCategory ? (
          <p className="text-center text-primaryHover opacity-50 text-sm mt-10">
            Select a category to view operations
          </p>
        ) : (
          <>
            <button
              onClick={() => {
                setSelectedCategory("");
                setSelectedOp("");
              }}
              className="w-full flex justify-center items-center px-3 py-2 mb-4 rounded-lg border border-borderLight text-sm font-medium transition hover:bg-primary/10"
            >
              Change Category
            </button>

            <h3 className="text-sm font-semibold text-primary mb-3 text-center uppercase tracking-wide">
              {labelForCategory(selectedCategory)}
            </h3>

            {Object.keys(operationsByCategory[selectedCategory] || {}).map((op) => (
              <button
                key={op}
                onClick={() => handleOperationClick(op)}
                className={`w-full text-left px-3 py-2.5 mb-2 rounded-lg border text-sm font-medium transition
                  ${
                    selectedOp === op
                      ? "bg-accentBlue/20 border-accentBlue text-primary shadow-sm"
                      : "border-borderLight hover:bg-accentBlue/10 hover:border-accentBlue/50"
                  }
                `}
              >
                {labelForOperation(op)}
              </button>
            ))}
          </>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 overflow-auto relative">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Feature Engineering</h1>

          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="flex items-center gap-2 bg-primary hover:bg-primaryHover transition px-4 py-2 rounded-lg text-sm font-semibold text-lightBg"
            >
              {selectedCategory
                ? labelForCategory(selectedCategory)
                : "Select Category"}
              <ChevronDown size={16} />
            </button>

            {showDropdown && (
              <div className="absolute right-0 mt-2 w-56 bg-lightBg border border-borderLight rounded-lg shadow-lg z-20">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleSelectCategory(cat)}
                    className={`w-full text-left px-4 py-2.5 text-sm transition 
                      ${
                        selectedCategory === cat
                          ? "bg-primary text-lightBg font-medium"
                          : "text-primaryHover hover:bg-primary/10"
                      }`}
                  >
                    {labelForCategory(cat)}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Info Bar */}
        {(selectedCategory || selectedColumn || selectedOp) && (
          <div className="p-4 border border-borderLight rounded-md mb-5 shadow-sm bg-lightBg">
            {selectedColumn && (
              <p className="text-sm text-primaryHover mb-1">
                Selected Column:{" "}
                <span className="font-medium text-primary">
                  {selectedColumn}
                </span>
              </p>
            )}

            {selectedCategory && (
              <p className="text-sm text-primaryHover mb-1">
                Category:{" "}
                <span className="font-medium text-primary">
                  {labelForCategory(selectedCategory)}
                </span>
              </p>
            )}

            {selectedOp && (
              <p className="text-sm text-primaryHover">
                Operation:{" "}
                <span className="font-medium text-primary">
                  {labelForOperation(selectedOp)}
                </span>
              </p>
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
          }}
          setSelectedType={() => {}}
          setSelectedOp={() => {}}
        />
      </div>

      {/* Bottom Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-30">
        <button
          onClick={() => navigate(`/dashboard/cleaning/${fileId}`)}
          className="
            px-5 py-3
            rounded-lg
            bg-lightBg
            border border-borderLight
            text-primary
            text-sm font-semibold
            shadow-md
            hover:bg-primary hover:text-lightBg
            transition
          "
        >
          ← Back to Cleaning
        </button>

        <button
          onClick={() => navigate(`/dashboard/pca/${fileId}`)}
          className="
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
          Move to PCA →
        </button>
      </div>

      {showPopup && (
        <OperationPopup
          selectedOp={selectedOp}
          selectedType={selectedCategory}
          subOps={currentSubOps}
          onClose={() => setShowPopup(false)}
          onApply={handleApplyOperation}
        />
      )}
    </div>
  );
};

export default FeatureEngineering;