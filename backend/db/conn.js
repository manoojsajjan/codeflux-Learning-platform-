const mongoose = require('mongoose');
const DB = process.env.DB;

mongoose.connect("mongodb://localhost:27017/codefile")
.then(()=>{
    console.log(`Database Connected Successfully!`);
}).catch((err)=>{
    console.log(`an error occured .The Error is :${err}`);
})