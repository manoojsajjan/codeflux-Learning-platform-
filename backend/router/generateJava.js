const fs = require('fs');
const path = require('path');
const { v4: uuid } = require('uuid');

const dirCodes = path.join(__dirname, "../java_runner");

if (!fs.existsSync(dirCodes)) {
  fs.mkdirSync(dirCodes, { recursive: true });
}

const generateJava = async (content) => {
  const jobId = uuid();
  const className = "Main";
  const filename = `${className}.java`;
  const filepath = path.join(dirCodes, filename);

  // replace class name automatically
  const finalCode = content.replace(
    /public\s+class\s+\w+/,
    `public class ${className}`
  );

  fs.writeFileSync(filepath, finalCode);
  return { filepath, className };
};

module.exports = { generateJava };
