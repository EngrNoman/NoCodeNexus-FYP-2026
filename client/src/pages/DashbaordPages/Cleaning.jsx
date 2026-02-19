import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

// Hooks
import useCleaningState, { WHOLE_TABLE_OPS } from "../../components/cleaning/hooks/useCleaningState";
import useCleaningApi from "../../components/cleaning/labelForType/useCleaningApi";

// Sub-components (yours)
import DataTypeSidebar from "../../components/cleaning/DataTypeSidebar";
import DataTable from "../../components/cleaning/DataTable";
import OperationPopup from "../../components/cleaning/OperationPopup";

// Local components
import CleaningHeader from "../../components/cleaning/CleaningHeader";
import CleaningInfoPanel from "../../components/cleaning/CleaningInfoPanel";

const Cleaning = () => {
  const { fileId } = useParams();
  const navigate = useNavigate();

  // ── State ──────────────────────────────────────────────────────
  const {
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
  } = useCleaningState();

  // ── API ────────────────────────────────────────────────────────
  const { fetchPreviewData, handleUpdateDtype, handleWholeTableOperation, handleApplyOperation } =
    useCleaningApi({
      fileId,
      tableData,
      selectedType,
      selectedColumn,
      setTableData,
      setLoading,
      setError,
      setDtypeApplied,
    });

  useEffect(() => {
    fetchPreviewData();
  }, [fileId]);

  // ── Handlers ───────────────────────────────────────────────────
  const handleSelectType = (type) => {
    setSelectedType(type);
    setSelectedOp("");
    setShowDropdown(false);
    setShowPopup(false);
    setDtypeApplied(false);
  };

  const handleOperationClick = (op) => {
    setSelectedOp(op);
    if (selectAll && WHOLE_TABLE_OPS.includes(op)) {
      handleWholeTableOperation(op);
    } else {
      setShowPopup(true);
    }
    setDtypeApplied(false);
  };

  const handleApplyDtype = () => handleUpdateDtype();

  const handleApplyOp = (payload) =>
    handleApplyOperation(payload, {
      selectedOp,
      onDone: () => setShowPopup(false),
    });

  // ── Render ─────────────────────────────────────────────────────
  return (
    <div className="flex h-screen bg-white text-gray-900">
      <DataTypeSidebar
        selectedType={selectedType}
        selectedOp={selectedOp}
        setSelectedOp={handleOperationClick}
        selectAll={selectAll}
      />

      <div className="flex-1 p-6 overflow-auto relative">
        {/* Header — hide dropdown when selectAll */}
        {!selectAll ? (
          <CleaningHeader
            selectedType={selectedType}
            showDropdown={showDropdown}
            setShowDropdown={setShowDropdown}
            onSelectType={handleSelectType}
          />
        ) : (
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Data Cleaning</h1>
          </div>
        )}

        {/* Info Panel — hide when selectAll */}
        {!selectAll && (
          <CleaningInfoPanel
            selectedType={selectedType}
            selectedOp={selectedOp}
            selectedColumn={selectedColumn}
            dtypeApplied={dtypeApplied}
            onApplyDtype={handleApplyDtype}
          />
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

      {/* Navigate button */}
      <button
        onClick={() => navigate(`/dashboard/feature-engineering/${fileId}`)}
        className="fixed bottom-6 right-6 px-5 py-3 rounded-lg bg-orange-500 text-white text-sm font-semibold shadow-md hover:bg-orange-600 transition"
      >
        Add Feature Engineering →
      </button>

      {/* Operation popup */}
      {showPopup && (
        <OperationPopup
          selectedOp={selectedOp}
          selectedType={selectedType}
          subOps={currentSubOps}
          onClose={() => setShowPopup(false)}
          onApply={handleApplyOp}
        />
      )}
    </div>
  );
};

export default Cleaning;