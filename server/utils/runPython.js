// utils/runPython.js
const { spawn } = require("child_process");

module.exports = function runPython(scriptPath, argsObj) {
  return new Promise((resolve, reject) => {
    const py = spawn("python", [scriptPath, JSON.stringify(argsObj)]);

    let data = "";
    let error = "";

    py.stdout.on("data", (chunk) => {
      data += chunk.toString();
    });

    py.stderr.on("data", (chunk) => {
      error += chunk.toString();
    });

    py.on("close", (code) => {
      if (code !== 0) {
        return reject({ error, code });
      }

      try {
        const json = JSON.parse(data);
        resolve(json);
      } catch (err) {
        reject({ error: "Invalid JSON from Python", data });
      }
    });
  });
};
