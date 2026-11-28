const { exec } = require("child_process");
const path = require("path");

const executeR = (filepath) => {
  return new Promise((resolve, reject) => {
    exec(`Rscript ${filepath}`, (error, stdout, stderr) => {
      if (error) {
        reject({ error, stderr });
      }
      if (stderr) {
        reject(stderr);
      }
      resolve(stdout);
    });
  });
};

module.exports = {
  executeR,
};
