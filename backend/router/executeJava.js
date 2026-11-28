const { exec } = require('child_process');
const path = require('path');

const executeJava = (filepath, className) => {
  return new Promise((resolve, reject) => {
    const dir = path.dirname(filepath);

    exec(
      `cd ${dir} && javac ${className}.java && java ${className}`,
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

module.exports = { executeJava };
