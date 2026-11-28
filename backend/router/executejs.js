const { spawn } = require("child_process");
const path = require("path");

const executejs = (filepath, input = "") => {

  return new Promise((resolve, reject) => {

    const uniqueName = path.basename(filepath);
    const dirPath = path.join(__dirname, "../js_runner");

    const process = spawn("node", [uniqueName], {
      cwd: dirPath
    });

    let output = "";
    let error = "";

    // ✅ send input
    process.stdin.write(input);
    process.stdin.end();

    process.stdout.on("data", (data) => {
      output += data.toString();
    });

    process.stderr.on("data", (data) => {
      error += data.toString();
    });

    // ✅ timeout protection
    const timeout = setTimeout(() => {
      process.kill();
      reject("Time Limit Exceeded");
    }, 5000);

    process.on("close", () => {
      clearTimeout(timeout);

      if (error) {
        return reject(error);
      }

      resolve(output);
    });

  });
};

module.exports = { executejs };