const { spawn } = require("child_process");
const path = require("path");
const File = require("../models/File");

exports.runFeatureEngineering = async (req, res) => {
    try {
        // Get logged-in user ID
        const userId = req.user.id;

        // Find latest uploaded file for this user
        const fileRecord = await File.findOne({ user: userId }).sort({ uploadDate: -1 });
        // console.log("file_path" ,fileRecord )

        if (!fileRecord || !fileRecord.path) {
            return res.status(404).json({ error: "No uploaded file found for this user." });
        }

        const filePath = fileRecord.path;

        // Spawn Python script
        const pythonProcess = spawn("python", [
            path.join(__dirname, "../python/feature_engineering.py"),
            filePath
        ]);

        let resultData = "";
        pythonProcess.stdout.on("data", (data) => {
            resultData += data.toString();
        });

        pythonProcess.stderr.on("data", (data) => {
            console.error(`Python Error: ${data}`);
        });

        pythonProcess.on("close", (code) => {
            try {
                const parsed = JSON.parse(resultData);
                res.json(parsed);
            } catch (error) {
                res.status(500).json({ error: "Failed to parse Python output" });
            }
        });

    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
};
