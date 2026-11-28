// import multer from 'multer';
// import {v4 as uuid} from 'uuid';
// import CloudinaryStorage from "multer-storage-cloudinary"
// import cloudinary from './cloudinary.js'

// const storage = multer.diskStorage({
    
    // destination(req,file,cb){
    //     cb(null,"uploads");
    // },
    // filename(req,file,cb){
    //     const id=uuid();

    //     const extName=file.originalname.split(".").pop();

    //     const fileName=`${id}.${extName}`;

    //     cb(null,fileName);
    // }
// });

const multer=require("multer");
const { CloudinaryStorage } =require("multer-storage-cloudinary");
const cloudinary = require("./cloudinary");

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "social_media",
    allowed_formats: ["jpg", "jpeg", "png"],
  },
});

const upload = multer({ storage });

module.exports={
  upload
}  