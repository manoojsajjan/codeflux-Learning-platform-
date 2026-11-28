const fs = require('fs')
const path = require('path');
const {v4:uuid} = require('uuid')

const dirCodes = path.join(__dirname,"../js_runner");
console.log('Python files are storing at:',dirCodes)
if(!fs.existsSync(dirCodes)){
    fs.mkdirSync(dirCodes,{recursive:true});
}

const generateJsFile = async (format,content)=>{

    const jobId = uuid(); 
    const filename = `${jobId}.${format}`
    const filepath = path.join(dirCodes,filename);

    await fs.writeFileSync(filepath,content);
    return filepath;

}
module.exports = {
    generateJsFile,
}