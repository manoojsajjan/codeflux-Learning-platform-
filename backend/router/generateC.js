const fs = require("fs");
const path = require("path");
const { v4: uuid } = require("uuid");

const dirCodes = path.join(__dirname, "../c_runner");

if (!fs.existsSync(dirCodes)) {
  fs.mkdirSync(dirCodes, { recursive: true });
}

const generateCFile = async (content) => {
  const jobId = uuid();
  const filename = `${jobId}.c`;
  const filepath = path.join(dirCodes, filename);

  fs.writeFileSync(filepath, content);
  return { filepath, jobId };
};

module.exports = { generateCFile };
