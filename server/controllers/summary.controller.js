const path = require("path");
const runPython = require("../utils/runPython");
const FileModel = require("../models/File");

exports.generateSummary = async (req, res) => {
    try {
        const { file_id } = req.body;

        // -----------------------------
        // VALIDATION
        // -----------------------------
        if (!file_id) {
            return res.status(400).json({
                success: false,
                message: "file_id is required"
            });
        }

        // -----------------------------
        // FIND FILE
        // -----------------------------
        const fileRecord = await FileModel.findById(file_id);
        if (!fileRecord) {
            return res.status(404).json({
                success: false,
                message: "File not found"
            });
        }

        const filePath = path.join("uploads", fileRecord.storedName);

        // -----------------------------
        // RUN PYTHON SCRIPT
        // -----------------------------
        const result = await runPython("python/summary_module.py", {
            file_path: filePath
        });

        if (!result.success) {
            return res.status(500).json({
                success: false,
                message: "Summary generation failed",
                error: result.message || "Unknown error"
            });
        }

        // -----------------------------
        // SUCCESS RESPONSE
        // -----------------------------
        return res.status(200).json({
            success: true,
            dataset_overview: result.dataset_overview,
            data_quality: result.data_quality,
            statistical_snapshot: result.statistical_snapshot,
            health_score: result.health_score
        });

    } catch (err) {
        console.error("Summary Controller Error:", err);
        return res.status(500).json({
            success: false,
            message: "Internal server error during summary generation",
            error: err.message
        });
    }
};