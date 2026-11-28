const { spawn } = require("child_process");
const path = require("path");

const executepy = (filepath, input = "") => {

  return new Promise((resolve, reject) => {

    const uniqueName = path.basename(filepath).split(".")[0];
    const wayName = path.join(__dirname, "../python_runner");

    console.log("File Location:", wayName);

    const process = spawn("python", [`${uniqueName}.py`], {
      cwd: wayName
    });

    let output = "";
    let error = "";

    // ✅ SEND INPUT TO PROGRAM
    process.stdin.write(input);
    process.stdin.end();

    process.stdout.on("data", (data) => {
      output += data.toString();
    });

    process.stderr.on("data", (data) => {
      error += data.toString();
    });

    process.on("close", (code) => {
      if (error) {
        console.log("Python Error:", error);
        return reject(error);
      }
      resolve(output);
    });

  });
};

module.exports = {
  executepy
};



// const {exec} = require('child_process')
// const path = require('path')

// const executepy = (filepath)=>{
    
//     return new Promise((resolve,reject)=>{

//         const uniqueName = path.basename(filepath).split(".")[0];
//         // const wayName = `${__dirname}/python_runner`;
//         // const dirCodes = path.join(__dirname,"../python_runner");

//         const wayName = path.join(__dirname,"../python_runner")
//         console.log("File Location:",wayName)
//         exec(
//             `cd ${wayName} && python ${uniqueName}.py`,
//             (error,stdout,stderr)=>{
//                 if (error) {
//                     console.error("manooj-Python execution error:", error);
//                     reject(error);
//                 } else if (stderr) {
//                     console.error("manooj-Python stderr:", stderr);
//                     reject(stderr);
//                 } else {
//                     console.log("manooj-Python stdout:", stdout);
//                     resolve(stdout);
//                 }
//             }
//         );
//     });
// };
// module.exports = {
//     executepy
// }