const { spawn } = require("child_process");

exports.runPython = (script, filePath) => {
  return new Promise((resolve, reject) => {
    const process = spawn("python", [`python_scripts/${script}`, filePath]);

    let output = "";
    process.stdout.on("data", (data) => output += data.toString());
    process.stderr.on("data", (err) => reject(err.toString()));

    process.on("close", () => resolve(output));
  });
};
