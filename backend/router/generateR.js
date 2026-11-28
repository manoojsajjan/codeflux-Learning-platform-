const fs = require('fs');
const path = require('path');
const { v4: uuid } = require('uuid');

const dirCodes = path.join(__dirname, "../r_runner");
console.log('R files are storing at:', dirCodes);

if (!fs.existsSync(dirCodes)) {
    fs.mkdirSync(dirCodes, { recursive: true });
}

const generateR = async (format, content) => {

    const jobId = uuid();
    const filename = `${jobId}.${format}`;   // example: abc123.r
    const filepath = path.join(dirCodes, filename);

    await fs.writeFileSync(filepath, content);
    return filepath;
}

module.exports = {
    generateR,
}
