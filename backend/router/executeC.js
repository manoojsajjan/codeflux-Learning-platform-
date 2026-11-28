const { exec } = require("child_process");
const path = require("path");

const executeC = (filepath, jobId) => {
  return new Promise((resolve, reject) => {
    const dir = path.dirname(filepath);
    const outputExe = `${jobId}.exe`;

    exec(
      `cd ${dir} && gcc ${jobId}.c -o ${outputExe} && ${outputExe}`,
      (error, stdout, stderr) => {
        if (error) {
          reject(stderr || error.message);
        } else {
          resolve(stdout);
        }
      }
    );
  });
};

module.exports = { executeC };
