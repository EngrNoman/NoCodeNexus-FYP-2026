const path = require("path");
const  runPython  = require("../utils/runPython");
const FileModel = require("../models/File");

exports.applyPCA = async (req, res) => {
    try {
        const { file_id, columns, n_components, variance_threshold } = req.body;

        // -----------------------------
        // VALIDATION
        // -----------------------------
        if (!file_id || !columns || !Array.isArray(columns) || columns.length === 0) {
            return res.status(400).json({
                success: false,
                message: "file_id and columns array are required"
            });
        }

        // -----------------------------
        // FIND FILE
        // -----------------------------
        const fileRecord = await FileModel.findById(file_id);
        if (!fileRecord) {
            return res.status(404).json({ success: false, message: "File not found" });
        }

        const filePath = path.join("uploads", fileRecord.storedName);

        // -----------------------------
        // PREPARE PYTHON ARGUMENTS
        // -----------------------------
        const pyArgs = {
            file_path: filePath,
            columns,
            n_components: n_components || null,
            variance_threshold: variance_threshold || null
        };

        // -----------------------------
        // RUN PYTHON
        // -----------------------------
        const result = await runPython("python/pca_module.py", pyArgs);

        // Python ensures success flag
        if (!result.success) {
            return res.status(500).json({
                success: false,
                message: "PCA script failed",
                error: result.message || "Unknown error"
            });
        }

        // -----------------------------
        // SUCCESS RESPONSE
        // -----------------------------
        return res.status(200).json({
            success: true,
            message: "PCA applied successfully",
            updated_file: result.output_file,
            summary: result.summary
        });

    } catch (err) {
        console.error("PCA Controller Error:", err);
        return res.status(500).json({
            success: false,
            message: "Internal server error during PCA",
            error: err.message
        });
    }
};
